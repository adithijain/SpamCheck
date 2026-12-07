"""PhishGuard backend (Flask). Run:  python app.py"""
import xml.etree.ElementTree as ET
from urllib.error import URLError
from urllib.request import urlopen

from flask import Flask, jsonify, request
from analyzer import analyze

app = Flask(__name__)
MAX_LEN = 2000
IC3_FEED_URL = "https://www.ic3.gov/PSA/rss"


@app.after_request
def add_cors(resp):
    # lets the Expo web app / phone call this server
    resp.headers["Access-Control-Allow-Origin"] = "*"
    resp.headers["Access-Control-Allow-Headers"] = "Content-Type"
    resp.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return resp


@app.get("/health")
def health():
    return jsonify(status="ok")


@app.get("/alerts")
def alerts_route():
    try:
        with urlopen(IC3_FEED_URL, timeout=5) as response:
            root = ET.fromstring(response.read())
    except (OSError, URLError, ET.ParseError) as error:
        app.logger.warning("Unable to load the IC3 alert feed: %s", error)
        return jsonify([])

    alerts = []
    for item in root.findall(".//item"):
        title = (item.findtext("title") or "").strip()
        date = (item.findtext("pubDate") or "").strip()
        link = (item.findtext("link") or "").strip()
        if title and date and link:
            alerts.append({"title": title, "date": date, "link": link})
    return jsonify(alerts)


@app.route("/analyze", methods=["POST", "OPTIONS"])
def analyze_route():
    if request.method == "OPTIONS":
        return ("", 204)
    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()
    if not message:
        return jsonify(error="Please send a message or link."), 400
    return jsonify(analyze(message[:MAX_LEN]))


if __name__ == "__main__":
    # 0.0.0.0 lets your phone (same Wi-Fi) reach the laptop
    app.run(host="0.0.0.0", port=8000, debug=False)
