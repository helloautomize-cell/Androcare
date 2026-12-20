#!/usr/bin/env python3
"""Prelaunch SEO check: metadata, JSON-LD graph integrity, markdown mirrors,
crawl files, dash scan and pending-marker scan. Runs against localhost:3000.
Usage: python scripts/seo-check.py  (start `npm run dev` or `npm start` first)"""
import csv, json, re, sys, html as htmlmod, urllib.request
from pathlib import Path

BASE = "http://localhost:3000"
SITE = "https://www.androcare.in"
errors, warnings = [], []
all_schema_ids, all_schema_refs = set(), []
entity_variants = {}

def fetch(url):
    return urllib.request.urlopen(url, timeout=40).read().decode("utf8")

def fetch_with_headers(url):
    response = urllib.request.urlopen(url, timeout=40)
    return response.read().decode("utf8"), {k.lower(): v for k, v in response.headers.items()}

def attrs(tag):
    return {m.group(1): htmlmod.unescape(m.group(2)) for m in re.finditer(r'([\w:-]+)="([^"]*)"', tag)}

def tags(html, name):
    return [attrs(m.group(0)) for m in re.finditer(rf"<{name}\b[^>]*>", html, re.I)]

def words(s):
    s = re.sub(r"<script.*?</script>", "", s, flags=re.S)
    s = re.sub(r"<style.*?</style>", "", s, flags=re.S)
    s = re.sub(r"<[^>]+>", " ", s)
    return re.findall(r"[A-Za-z0-9][A-Za-z0-9'’.%+-]*", htmlmod.unescape(s))

def scan_empty(node, path, slug):
    if isinstance(node, dict):
        for k, v in node.items():
            scan_empty(v, f"{path}.{k}", slug)
    elif isinstance(node, list):
        for i, v in enumerate(node):
            scan_empty(v, f"{path}[{i}]", slug)
    elif isinstance(node, str):
        if not node.strip():
            errors.append(f"{slug}: empty schema value at {path}")
        if "[CONFIRM]" in node:
            errors.append(f"{slug}: [CONFIRM] in schema at {path}")

def collect_ids_refs(node, ids, refs):
    if isinstance(node, dict):
        node_id = node.get("@id")
        if isinstance(node_id, str):
            if len(node) == 1:
                refs.append(node_id)
            else:
                ids.add(node_id)
        for v in node.values():
            collect_ids_refs(v, ids, refs)
    elif isinstance(node, list):
        for v in node:
            collect_ids_refs(v, ids, refs)

def node_types(node):
    value = node.get("@type")
    return value if isinstance(value, list) else [value]

def has_type(node, type_name):
    return type_name in node_types(node)

def ref_id(value):
    return value.get("@id") if isinstance(value, dict) else None

rows = list(csv.DictReader(open("docs/seo-meta.csv", encoding="utf8")))
print(f"checking {len(rows)} pages against {BASE} ...")
dash = ["—", "–"]

for r in rows:
    slug = r["slug"]
    path = "/" if slug == "index" else f"/{slug}/"
    url = BASE + path
    try:
        h = fetch(url)
    except Exception as e:
        errors.append(f"{slug}: fetch failed {e}")
        continue

    t = re.search(r"<title>(.*?)</title>", h, re.S)
    title = htmlmod.unescape(t.group(1)).strip() if t else ""
    expected = r["title"].strip()
    if title != expected:
        errors.append(f"{slug}: title mismatch: {title!r} vs csv {expected!r}")
    if int(r["title_len"]) != len(expected):
        errors.append(f"{slug}: csv title_len {r['title_len']} != actual csv length {len(expected)}")

    metas = tags(h, "meta")
    links = tags(h, "link")
    descriptions = [m.get("content", "") for m in metas if m.get("name") == "description"]
    if not descriptions or descriptions[0].strip() != r["description"].strip():
        errors.append(f"{slug}: description mismatch")
    if int(r["desc_len"]) != len(r["description"].strip()):
        errors.append(f"{slug}: csv desc_len {r['desc_len']} != actual csv length {len(r['description'].strip())}")
    if len(r["description"].strip()) > 160:
        warnings.append(f"{slug}: description is {len(r['description'].strip())} chars")

    canonicals = [l.get("href") for l in links if l.get("rel") == "canonical"]
    if canonicals != [r["url"]]:
        errors.append(f"{slug}: canonical mismatch: {canonicals!r} vs {r['url']!r}")

    markdown_url = f"{SITE}/{slug}.md"
    markdown_alternates = [l.get("href") for l in links if l.get("rel") == "alternate" and l.get("type") == "text/markdown"]
    if markdown_alternates != [markdown_url]:
        errors.append(f"{slug}: markdown alternate mismatch: {markdown_alternates!r}")

    robots = next((m.get("content", "") for m in metas if m.get("name") == "robots"), "")
    for required in ["index", "follow", "max-image-preview:large", "max-snippet:-1", "max-video-preview:-1"]:
        if required not in robots:
            errors.append(f"{slug}: robots meta missing {required!r}")

    og_file = Path(f"public/og/{slug}.png")
    expected_og = f"{SITE}/og/{slug}.png" if og_file.exists() else f"{SITE}/og/index.png"
    og_images = [m.get("content") for m in metas if m.get("property") == "og:image"]
    if og_images != [expected_og]:
        errors.append(f"{slug}: og:image mismatch: {og_images!r} vs {expected_og!r}")

    orig = Path(f"site/{'index' if slug=='index' else slug}.html")
    if orig.exists():
        o = orig.read_text(encoding="utf8")
        om = re.search(r"<main[^>]*>(.*)</main>", o, re.S)
        rm = re.search(r"<main[^>]*>(.*)</main>", h, re.S)
        if om and rm:
            ow, rw = words(om.group(1)), words(rm.group(1))
            if ow != rw:
                errors.append(f"{slug}: word mismatch rendered {len(rw)} vs approved {len(ow)}")

    schema_scripts = re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S)
    if len(schema_scripts) != 1:
        warnings.append(f"{slug}: {len(schema_scripts)} JSON-LD scripts; expected one consolidated graph")

    page_ids, page_refs, nodes = set(), [], []
    for m in schema_scripts:
        try:
            graph = json.loads(htmlmod.unescape(m))
            scan_empty(graph, "$", slug)
            collect_ids_refs(graph, page_ids, page_refs)
            collect_ids_refs(graph, all_schema_ids, all_schema_refs)
            nodes.extend(graph.get("@graph", []))
            if re.search(r"#entity-\d+", m):
                errors.append(f"{slug}: legacy numeric entity id in schema")
        except Exception as e:
            errors.append(f"{slug}: invalid JSON-LD {e}")

    for n in nodes:
        if n.get("@type") in ["MedicalCondition", "MedicalProcedure", "MedicalTest"] and isinstance(n.get("@id"), str):
            entity_variants.setdefault(n["@id"], {})[slug] = json.dumps(n, sort_keys=True)

    for required_type in ["WebSite", "Organization"]:
        if not any(has_type(n, required_type) for n in nodes):
            errors.append(f"{slug}: missing {required_type} schema node")
    if slug != "index" and not any(has_type(n, "BreadcrumbList") for n in nodes):
        errors.append(f"{slug}: missing BreadcrumbList schema node")
    if not any(n.get("@id") == f"{SITE}/#clinic" for n in nodes):
        errors.append(f"{slug}: missing stable clinic entity")
    if not any(n.get("@id") == f"{SITE}/#dr-g-rahul-reddy" for n in nodes):
        errors.append(f"{slug}: missing stable physician entity")

    clinic_node = next((n for n in nodes if n.get("@id") == f"{SITE}/#clinic"), None)
    if clinic_node:
        if clinic_node.get("email") != "info.androcare@gmail.com":
            errors.append(f"{slug}: clinic schema email mismatch")
        geo = clinic_node.get("geo", {})
        if geo.get("latitude") != 17.421542 or geo.get("longitude") != 78.409582:
            errors.append(f"{slug}: clinic schema geo coordinates mismatch")
        if clinic_node.get("openingHours") != "Mo-Sa 08:00-18:00":
            errors.append(f"{slug}: clinic schema openingHours mismatch")
        hours_spec = (clinic_node.get("openingHoursSpecification") or [{}])[0]
        if hours_spec.get("opens") != "08:00" or hours_spec.get("closes") != "18:00" or "Sunday" in hours_spec.get("dayOfWeek", []):
            errors.append(f"{slug}: clinic schema openingHoursSpecification mismatch")
        if clinic_node.get("hasMap") != "https://maps.app.goo.gl/ggpCXCK7mxu3F4Az8":
            errors.append(f"{slug}: clinic schema hasMap mismatch")
        expected_same_as = [
            "https://maps.app.goo.gl/ggpCXCK7mxu3F4Az8",
            "https://www.practo.com/hyderabad/clinic/androcare-andrology-men-s-health-institute-jubilee-hills",
            "https://www.youtube.com/@androcareandrologyclinic",
            "https://www.instagram.com/androcareandrologyinstitute/",
            "https://www.facebook.com/androcare",
        ]
        if clinic_node.get("sameAs") != expected_same_as:
            errors.append(f"{slug}: clinic schema sameAs profiles mismatch")

    physician_node = next((n for n in nodes if n.get("@id") == f"{SITE}/#dr-g-rahul-reddy"), None)
    if physician_node and "https://www.practo.com/hyderabad/doctor/dr-rahul-reddy-urologist-1" not in (physician_node.get("sameAs") or []):
        errors.append(f"{slug}: physician schema missing Practo profile")

    webpage = next((n for n in nodes if str(n.get("@id", "")).endswith("#webpage")), None)
    if not webpage:
        errors.append(f"{slug}: missing WebPage/MedicalWebPage node")
    else:
        if webpage.get("url") != r["url"]:
            errors.append(f"{slug}: schema webpage url mismatch: {webpage.get('url')!r}")
        if webpage.get("inLanguage") != "en-IN":
            errors.append(f"{slug}: schema webpage missing en-IN language")
        if ref_id(webpage.get("isPartOf")) != f"{SITE}/#website":
            errors.append(f"{slug}: schema webpage isPartOf does not reference site WebSite")
        if ref_id(webpage.get("publisher")) != f"{SITE}/#organization":
            errors.append(f"{slug}: schema webpage publisher does not reference Organization")
        if ref_id(webpage.get("reviewedBy")) != f"{SITE}/#dr-g-rahul-reddy":
            errors.append(f"{slug}: schema webpage reviewedBy should reference Dr. G. Rahul Reddy")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(webpage.get("dateModified", ""))):
            warnings.append(f"{slug}: schema webpage dateModified missing or not ISO")
        image = webpage.get("primaryImageOfPage", {})
        if isinstance(image, dict) and image.get("url") != expected_og:
            errors.append(f"{slug}: schema primaryImageOfPage mismatch: {image.get('url')!r}")
        if has_type(webpage, "MedicalWebPage"):
            if webpage.get("specialty") != "https://schema.org/Urologic":
                errors.append(f"{slug}: MedicalWebPage missing Urologic specialty")
            if ref_id(webpage.get("author")) != f"{SITE}/#organization":
                errors.append(f"{slug}: MedicalWebPage author should be the Organization")
            audience = webpage.get("audience", {})
            if not isinstance(audience, dict) or audience.get("audienceType") != "Patient":
                errors.append(f"{slug}: MedicalWebPage missing Patient medical audience")
            if webpage.get("lastReviewed") != "2026-12-01":
                errors.append(f"{slug}: MedicalWebPage lastReviewed should be 2026-12-01")
            if r["type"] == "guide" and not webpage.get("citation"):
                errors.append(f"{slug}: medical guide has no schema citations")

    faq_nodes = [n for n in nodes if has_type(n, "FAQPage")]
    expected_faq_count = int(r["faq_count"])
    if expected_faq_count:
        if not faq_nodes:
            errors.append(f"{slug}: expected {expected_faq_count} FAQ schema questions but no FAQPage node")
        else:
            questions = faq_nodes[0].get("mainEntity", [])
            if len(questions) != expected_faq_count:
                errors.append(f"{slug}: FAQ schema count {len(questions)} != csv {expected_faq_count}")
            for q in questions:
                answer = q.get("acceptedAnswer", {}) if isinstance(q, dict) else {}
                if not q.get("name") or not answer.get("text"):
                    errors.append(f"{slug}: FAQ schema question missing name or answer text")
    elif faq_nodes:
        warnings.append(f"{slug}: FAQ schema exists but csv faq_count is zero")

    body = re.sub(r"<script.*?</script>", "", h, flags=re.S)
    for ch in dash:
        if ch in body:
            errors.append(f"{slug}: {'em' if ch==dash[0] else 'en'} dash in rendered HTML")
            break

    pending_match = re.search(r'<(?:span|p|div|li)[^>]*class="[^"]*sx-pend[^"]*"[^>]*>(.*?)</(?:span|p|div|li)>', h, flags=re.S)
    if pending_match:
        marker_text = re.sub(r"<[^>]+>", "", pending_match.group(1)).strip()
        warnings.append(f"{slug}: unresolved pending marker: {htmlmod.unescape(marker_text) or '?'}")
    if "[CONFIRM]" in h:
        warnings.append(f"{slug}: [CONFIRM] marker present")

    try:
        markdown, markdown_headers = fetch_with_headers(f"{BASE}/{slug}.md")
        if "text/markdown" not in markdown_headers.get("content-type", ""):
            errors.append(f"{slug}: markdown mirror content-type is {markdown_headers.get('content-type')!r}")
        if not re.match(r"^---\r?\n", markdown):
            errors.append(f"{slug}: markdown mirror missing frontmatter")
        if "medical_review: reviewed" not in markdown or "medical_reviewer: Dr. G. Rahul Reddy" not in markdown or "medical_review_date: 2026-12-01" not in markdown:
            errors.append(f"{slug}: markdown mirror missing confirmed medical-review metadata")
        date_match = re.search(r"^last_updated:\s*(\S+)\s*$", markdown, re.M)
        if not date_match or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date_match.group(1)):
            errors.append(f"{slug}: markdown mirror last_updated missing or not ISO")
        for marker in ["{CONFIRM", "{Agent:", "(Agent:", "Behaviour for the agent", "lede under the H1", "petrol box"]:
            if marker.lower() in markdown.lower():
                errors.append(f"{slug}: markdown mirror exposes internal marker {marker!r}")
    except Exception as e:
        errors.append(f"{slug}: markdown mirror fetch failed {e}")

for entity_id, variants in entity_variants.items():
    if len(set(variants.values())) > 1:
        errors.append(f"schema graph: inconsistent cross-page entity definition {entity_id} on {', '.join(sorted(variants))}")

for ref in sorted(set(all_schema_refs)):
    if ref.startswith(SITE) and ref not in all_schema_ids:
        errors.append(f"schema graph: unresolved site-wide reference {ref}")

crawl_checks = [("/robots.txt", "robots"), ("/sitemap.xml", "sitemap"), ("/llms.txt", "llms"), ("/llms-full.txt", "llms-full"), ("/humans.txt", "humans")]
for path, name in crawl_checks:
    try:
        c = fetch(BASE + path)
        if len(c) < 50:
            errors.append(f"{name}: suspiciously short")
    except Exception as e:
        errors.append(f"{name}: fetch failed {e}")

try:
    sm = fetch(BASE + "/sitemap.xml")
    nurls = sm.count("<url>")
    if nurls != len(rows):
        errors.append(f"sitemap: {nurls} urls, expected {len(rows)}")
    for r in rows:
        if f"<loc>{r['url']}</loc>" not in sm:
            errors.append(f"sitemap: missing or non-canonical url {r['url']}")
except Exception:
    pass

try:
    robots = fetch(BASE + "/robots.txt")
    for bot in ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "DuckAssistBot", "Meta-ExternalFetcher"]:
        if f"User-agent: {bot}" not in robots:
            errors.append(f"robots: missing {bot}")
    for line in ["Sitemap: https://www.androcare.in/sitemap.xml", "# LLM guide: https://www.androcare.in/llms.txt", "# Full content: https://www.androcare.in/llms-full.txt"]:
        if line not in robots:
            errors.append(f"robots: missing {line}")
except Exception:
    pass

try:
    llms = fetch(BASE + "/llms.txt")
    for section in ["## Verified key facts", "## Entity boundaries and disambiguation", "## Facts that must not be invented", "## High-intent answer map", "## Patient-language and synonym map", "## Care pathways"]:
        if section not in llms:
            errors.append(f"llms: missing section {section}")
    if llms.count("**Answer:**") < 25:
        errors.append("llms: high-intent answer map does not contain direct answers")
except Exception:
    pass

try:
    llms_full = fetch(BASE + "/llms-full.txt")
    for r in rows:
        if f"SLUG: {r['slug']}" not in llms_full:
            errors.append(f"llms-full: missing {r['slug']}")
    for marker in ["{CONFIRM", "{Agent:", "(Agent:", "Behaviour for the agent", "lede under the H1", "petrol box", "| Icon |"]:
        if marker.lower() in llms_full.lower():
            errors.append(f"llms-full: exposes internal marker {marker!r}")
    expected_review_header = "MEDICAL_REVIEW: reviewed by Dr. G. Rahul Reddy on 2026-12-01"
    if llms_full.count(expected_review_header) != len(rows):
        errors.append(f"llms-full: expected {len(rows)} confirmed medical-review headers")
except Exception:
    pass

print(f"\n{len(errors)} errors, {len(warnings)} warnings")
for e in errors: print("ERROR:", e)
for w in warnings: print("WARN:", w)
sys.exit(1 if errors else 0)
