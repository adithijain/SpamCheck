"""PDF checks for PhishGuard."""
from io import BytesIO
from urllib.parse import urlparse

from pypdf import PdfReader

from analyzer import analyze, extract_urls, registered_domain

MAX_PDF_SIZE = 5 * 1024 * 1024
RISKY_FEATURES = {
    b"/JavaScript": "PDF contains JavaScript",
    b"/JS": "PDF contains a JavaScript action",
    b"/Launch": "PDF contains a launch action",
    b"/OpenAction": "PDF contains an open action",
    b"/EmbeddedFile": "PDF contains an embedded file",
}


def _website(value):
    parsed = urlparse(value if "://" in value else "//" + value)
    if not parsed.hostname:
        return None
    return registered_domain(parsed.hostname.lower())


def check_pdf(data: bytes):
    if len(data) > MAX_PDF_SIZE:
        return {"error": "PDF must be 5 MB or smaller."}
    if not data.startswith(b"%PDF"):
        return {"error": "The selected file is not a valid PDF."}

    try:
        reader = PdfReader(BytesIO(data), strict=False)
        if reader.is_encrypted and not reader.decrypt(""):
            return {"error": "Password-protected PDFs are not supported."}

        page_count = len(reader.pages)
        pages = list(reader.pages[:20])
        page_texts = [page.extract_text() or "" for page in pages]
        text = "\n".join(page_texts).strip()
        links = []
        mismatched_links = 0

        for page in pages:
            positioned_text = []
            if page.get("/Annots"):
                def collect_positioned_text(fragment, cm, tm, *_):
                    positioned_text.append((fragment, tm[4] + cm[4], tm[5] + cm[5]))

                page.extract_text(
                    visitor_text=collect_positioned_text
                )
            for annotation in page.get("/Annots", []):
                annotation = annotation.get_object()
                action = annotation.get("/A")
                if not action:
                    continue
                uri = action.get_object().get("/URI")
                if not uri:
                    continue
                uri = str(uri)
                links.append(uri)
                target_website = _website(uri)
                rect = annotation.get("/Rect")
                if not target_website or not rect or len(rect) != 4:
                    continue
                x0, y0, x1, y1 = map(float, rect)
                visible_text = "".join(
                    fragment
                    for fragment, x, y in positioned_text
                    if x0 <= x <= x1 and y0 <= y <= y1
                )
                visible_websites = [
                    website
                    for website in (_website(url) for url in extract_urls(visible_text))
                    if website
                ]
                if any(website != target_website for website in visible_websites):
                    mismatched_links += 1

    except Exception:
        return {"error": "The PDF could not be read."}

    if not text:
        return {
            "risk": "Low signals",
            "score": 0,
            "reasons": ["No readable text was found; the PDF may be a scanned image."],
            "advice": "No readable text was found. Check the document carefully before acting on it.",
            "links_found": len(links),
            "pages": page_count,
        }

    result = analyze((text + "\n" + "\n".join(links))[:4000])
    score = result["score"]
    reasons = list(result["reasons"])

    score += 25 * mismatched_links
    reasons.extend(
        ["A link shows a different website from the one it opens"] * mismatched_links
    )

    for marker, reason in RISKY_FEATURES.items():
        if marker in data:
            score += 25
            reasons.append(reason)

    score = min(score, 100)
    risk = "High risk" if score >= 40 else "Be cautious" if score >= 20 else "Low signals"
    if risk == "High risk":
        result["advice"] = (
            "Do not tap links or share any information. Verify the claim using the "
            "organisation's official app or contact details, and report it to 1930 "
            "or cybercrime.gov.in if you lost money."
        )
    elif risk == "Be cautious":
        result["advice"] = (
            "Pause before responding. Check the sender and confirm the message "
            "through an official channel before clicking anything."
        )
    result.update(
        risk=risk,
        score=score,
        reasons=reasons,
        links_found=len(links),
        pages=page_count,
    )
    return result
