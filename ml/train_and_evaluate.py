#!/usr/bin/env python3
"""
CyberSafe Data Science Training & Benchmark Pipeline
----------------------------------------------------
Trains L2-regularized Logistic Regression models on labeled URL and
SMS/WhatsApp/Email datasets using a deterministic stratified 75/25 split,
benchmarks against the deterministic rule-based baseline on the unseen holdout
test split, performs 5-fold stratified cross-validation, and exports learned
parameters + metrics to src/data/mlModels.json and ml/evaluation_report.json.
"""

from __future__ import annotations

import csv
import json
import math
import random
import re
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
URL_CSV = ROOT / "ml" / "url_dataset.csv"
MSG_CSV = ROOT / "ml" / "message_dataset.csv"
SRC_OUT = ROOT / "src" / "data" / "mlModels.json"
REPORT_OUT = ROOT / "ml" / "evaluation_report.json"

# ---------------------------------------------------------------------------
# Shared URL lexical constants (synchronized 1:1 with src/utils/urlAnalyzer.ts)
# ---------------------------------------------------------------------------
SHORTENER_DOMAINS = {
    "bit.ly", "tinyurl.com", "t.co", "goo.gl", "rb.gy", "cutt.ly", "is.gd",
    "ow.ly", "shorturl.at", "tiny.cc", "buff.ly", "rebrand.ly", "bit.do",
    "surl.li", "v.gd", "mcaf.ee", "qr.ae", "short.io",
}

SUSPICIOUS_KEYWORDS = [
    "login", "signin", "sign-in", "verify", "verification", "secure",
    "security", "update", "account", "banking", "confirm", "wallet", "kyc",
    "suspend", "suspended", "locked", "urgent", "claim", "reward", "prize",
    "free", "gift", "password", "passcode", "otp", "billing", "refund",
    "helpdesk", "support", "recover", "unlock", "webscr", "auth",
]

BRAND_TOKENS = [
    "sbi", "onlinesbi", "hdfc", "icici", "axis", "kotak", "pnb", "canara",
    "paytm", "phonepe", "gpay", "bhim", "npci", "uidai", "aadhaar", "irctc",
    "indiapost", "epfo", "incometax", "flipkart", "amazon", "bluedart",
    "delhivery", "google", "microsoft", "apple", "whatsapp", "facebook",
    "instagram",
]

TYPOSQUAT_REGEXES = [
    re.compile(r"onlinesb[1i]|sb[1i]-?online|sb1bank", re.I),
    re.compile(r"hdfcb[a4]nk|hdfc-?kyc|hdfc1", re.I),
    re.compile(r"icic[1l]bank|1cici", re.I),
    re.compile(r"payt[rn]m|paytm-?kyc|paytrn", re.I),
    re.compile(r"ph[0o]nepe|phonep[e3]-?kyc", re.I),
    re.compile(r"uida[1l]|aadhar-?update", re.I),
    re.compile(r"irct[c]{2}|1rctc", re.I),
    re.compile(r"fl[1i]pkart|f1ipkart", re.I),
    re.compile(r"amaz[0o]n|arnazon", re.I),
    re.compile(r"g[0o]{2}gle|go0gle|g0ogle", re.I),
    re.compile(r"whatsap+[^.]|whastapp", re.I),
    re.compile(r"instag[ra]+m|1nstagram", re.I),
]

HIGH_RISK_TLDS = {
    "tk", "ml", "ga", "cf", "gq", "xyz", "top", "buzz", "click", "loan",
    "work", "zip", "mov", "rest", "surf", "cam",
}

LEGITIMATE_BRAND_DOMAINS = {
    "onlinesbi.sbi", "sbi.co.in", "hdfcbank.com", "icicibank.com",
    "axisbank.com", "kotak.com", "pnbindia.in", "canarabank.com", "paytm.com",
    "phonepe.com", "bhimupi.org.in", "npci.org.in", "uidai.gov.in",
    "irctc.co.in", "indiapost.gov.in", "epfindia.gov.in", "incometax.gov.in",
    "cybercrime.gov.in", "sancharsaathi.gov.in", "rbi.org.in", "flipkart.com",
    "amazon.in", "bluedart.com", "delhivery.com", "google.com",
    "microsoft.com", "apple.com", "whatsapp.com", "facebook.com",
    "instagram.com",
}

URL_FEATURE_NAMES = [
    "url_length_norm",
    "hostname_length_norm",
    "subdomain_depth_norm",
    "hyphen_count_norm",
    "digit_ratio_host",
    "has_ip_host",
    "has_at_symbol",
    "has_punycode_or_non_ascii",
    "is_explicit_http",
    "is_shortener",
    "has_high_risk_tld",
    "has_typosquat",
    "has_brand_unofficial",
    "suspicious_kw_count_norm",
    "suspicious_kw_in_host",
    "has_non_standard_port",
    "has_double_slash_path",
    "has_executable_ext",
    "encoded_tokens_norm",
    "is_known_official_domain",
]


def get_root_domain(hostname: str) -> str:
    parts = [p for p in hostname.lower().split(".") if p]
    if len(parts) <= 2:
        return ".".join(parts)
    if len(parts[-1]) == 2 and parts[-2] in {"co", "com", "org", "gov", "ac", "net", "edu"}:
        return ".".join(parts[-3:])
    return ".".join(parts[-2:])


def extract_url_features_and_rule_score(raw_url: str) -> tuple[list[float], int]:
    trimmed = raw_url.strip()
    has_scheme = bool(re.match(r"^[a-zA-Z][a-zA-Z0-9+.-]*://", trimmed))
    candidate = trimmed if has_scheme else f"https://{trimmed}"
    parsed = urlparse(candidate)

    hostname = (parsed.hostname or "").lower()
    root_domain = get_root_domain(hostname)
    labels = [p for p in hostname.split(".") if p]
    tld = labels[-1] if labels else ""
    path_and_query = f"{parsed.path or ''}{('?' + parsed.query) if parsed.query else ''}{('#' + parsed.fragment) if parsed.fragment else ''}".lower()

    is_ipv4 = bool(re.match(r"^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$", hostname))
    is_ipv6 = hostname.startswith("[") and hostname.endswith("]") and ":" in hostname
    is_num_hex_ip = bool(re.match(r"^(0x[0-9a-f]+|\d{8,11})$", hostname, re.I))
    has_ip = 1.0 if (is_ipv4 or is_ipv6 or is_num_hex_ip) else 0.0

    has_at = 1.0 if ("@" in trimmed or bool(parsed.username) or bool(parsed.password)) else 0.0
    has_puny = 1.0 if (any(l.startswith("xn--") for l in labels) or bool(re.search(r"[^\x00-\x7F]", trimmed))) else 0.0
    is_http = 1.0 if (has_scheme and parsed.scheme.lower() == "http") else 0.0
    is_short = 1.0 if (hostname in SHORTENER_DOMAINS or root_domain in SHORTENER_DOMAINS) else 0.0

    sub_parts = [p for p in re.sub(r"^www\.", "", hostname).split(".") if p]
    sub_depth = max(0, len(sub_parts) - 2)

    matched_kws = [
        kw for kw in SUSPICIOUS_KEYWORDS
        if re.search(rf"(^|[^a-z0-9]){re.escape(kw)}([^a-z0-9]|$)", hostname, re.I)
        or re.search(rf"(^|[^a-z0-9]){re.escape(kw)}([^a-z0-9]|$)", path_and_query, re.I)
    ]
    kw_in_host = 1.0 if any(kw in hostname for kw in matched_kws) else 0.0

    is_official = 1.0 if root_domain in LEGITIMATE_BRAND_DOMAINS else 0.0
    has_typo = 1.0 if (not is_official and any(rx.search(hostname) for rx in TYPOSQUAT_REGEXES)) else 0.0
    has_brand_unoff = 1.0 if (not is_official and not has_typo and any(b in hostname for b in BRAND_TOKENS)) else 0.0
    has_risky_tld = 1.0 if tld in HIGH_RISK_TLDS else 0.0

    hyphen_count = hostname.count("-")
    digit_ratio = sum(ch.isdigit() for ch in hostname) / max(1, len(hostname))
    port = str(parsed.port) if parsed.port else ""
    non_std_port = 1.0 if (port and port not in {"80", "443"}) else 0.0
    double_slash = 1.0 if "//" in (parsed.path or "") else 0.0
    encoded_count = len(re.findall(r"%[0-9a-fA-F]{2}", trimmed))
    has_exec = 1.0 if re.search(r"\.(apk|exe|scr|bat|msi|dmg|iso|vbs)(\?|$)", parsed.path or "", re.I) else 0.0

    features = [
        min(len(trimmed), 180) / 180.0,
        min(len(hostname), 80) / 80.0,
        min(sub_depth, 4) / 4.0,
        min(hyphen_count, 5) / 5.0,
        digit_ratio,
        has_ip,
        has_at,
        has_puny,
        is_http,
        is_short,
        has_risky_tld,
        has_typo,
        has_brand_unoff,
        min(len(matched_kws), 5) / 5.0,
        kw_in_host,
        non_std_port,
        double_slash,
        has_exec,
        min(encoded_count, 6) / 6.0,
        is_official,
    ]

    # Exact baseline rule score matching src/utils/urlAnalyzer.ts
    rule_pts = 0
    if has_ip: rule_pts += 30
    if has_at: rule_pts += 25
    if has_puny: rule_pts += 25
    if is_http: rule_pts += 15
    if is_short: rule_pts += 20
    if len(sub_parts) >= 5: rule_pts += 20
    elif len(sub_parts) == 4: rule_pts += 12
    if len(trimmed) > 120: rule_pts += 15
    elif len(trimmed) > 75: rule_pts += 8
    if len(matched_kws) >= 3: rule_pts += 20
    elif len(matched_kws) >= 1: rule_pts += (14 if kw_in_host else 8)
    if has_typo: rule_pts += 30
    if has_brand_unoff: rule_pts += 25
    if has_risky_tld: rule_pts += 15
    if hyphen_count >= 3: rule_pts += 12
    if non_std_port: rule_pts += 15
    if double_slash: rule_pts += 12
    if encoded_count >= 4 or "%40" in trimmed.lower() or "%2f" in trimmed.lower(): rule_pts += 10
    if has_exec: rule_pts += 25

    return features, min(100, rule_pts)


# ---------------------------------------------------------------------------
# Message Scam Rules & TF-IDF Tokenization (synced with messageAnalyzer.ts)
# ---------------------------------------------------------------------------
SCAM_RULE_SPECS = [
    (30, [
        re.compile(r"\b(share|send|provide|enter|verify|confirm)\s+(your\s+)?(otp|one[\s-]?time[\s-]?password|upi\s*pin|atm\s*pin|pin|cvv|passcode|password)\b", re.I),
        re.compile(r"\b(otp|cvv|upi\s*pin|verification\s*code|6[\s-]?digit\s*code)\b", re.I),
    ]),
    (25, [
        re.compile(r"\b(update|complete|verify|pending)\s+(your\s+)?(kyc|pan\s*card|aadhaar|bank\s*details|account\s*details)\b", re.I),
        re.compile(r"\b(kyc\s*(expired|update|suspended|pending)|pan\s*card|aadhaar\s*number|account\s*number|ifsc\s*code|credit\s*card\s*number|debit\s*card|net\s*banking|card\s*expiry)\b", re.I),
    ]),
    (20, [
        re.compile(r"\b(urgent|immediately|act\s*now|final\s*notice|last\s*warning|expires?\s*today|within\s*\d+\s*(hours?|hrs?|minutes?|mins?))\b", re.I),
        re.compile(r"\b(account\s*(will\s*be\s*)?(blocked|suspended|deactivated|frozen|closed)|sim\s*(will\s*be\s*)?(blocked|deactivated)|digital\s*arrest|legal\s*action|arrest\s*warrant|police\s*case|disconnect(ed)?\s*tonight)\b", re.I),
    ]),
    (25, [
        re.compile(r"\b(congratulations|you\s*(have\s*)?won|lucky\s*(winner|draw)|jackpot|lottery\s*winner|cash\s*prize|claim\s*(your\s*)?(prize|reward|gift|bonus)|unclaimed\s*reward|selected\s*as\s*(a\s*)?winner)\b", re.I),
    ]),
    (25, [
        re.compile(r"\b(processing\s*fee|registration\s*fee|advance\s*fee|pay\s*fee|refundable\s*deposit|customs\s*duty\s*fee)\b", re.I),
        re.compile(r"\b(scan\s*(the\s*)?qr|enter\s*(your\s*)?upi\s*pin\s*to\s*receive|receive\s*money|gift\s*card|google\s*play\s*card|send\s*money\s*to\s*claim)\b", re.I),
    ]),
    (22, [
        re.compile(r"\b(part[\s-]?time\s*job|work\s*from\s*home|daily\s*(income|earning|payout)|earn\s*(rs\.?|inr|₹)?\s*\d[\d,]*\s*(per\s*day|daily|weekly)|no\s*experience\s*needed|like\s*and\s*earn|subscribe\s*and\s*earn|telegram\s*task|hr\s*department\s*hiring)\b", re.I),
    ]),
    (15, [
        re.compile(r"\b(reserve\s*bank|rbi|trai|uidai|epfo|income\s*tax|customs\s*department|cyber\s*police|cbi|narcotics|electricity\s*board|bescom|msedcl|india\s*post|bluedart|delhivery|irctc|fastag|sbi|hdfc|icici|axis\s*bank|paytm|phonepe|bhim|bank\s*manager|customer\s*care\s*executive)\b", re.I),
    ]),
    (20, [
        re.compile(r"\b(double\s*your\s*money|guaranteed\s*(return|profit)|100%\s*profit|risk[\s-]?free\s*(profit|investment)|instant\s*loan\s*approved|pre[\s-]?approved\s*loan|zero\s*interest\s*loan|0%\s*interest|investment\s*scheme)\b", re.I),
    ]),
]

URL_EXTRACT_RX = re.compile(
    r"\b((?:https?://|www\.)[^\s<>\"{}|\\^`\[\]]+|\b(?:bit\.ly|tinyurl\.com|t\.co|rb\.gy|cutt\.ly|shorturl\.at|wa\.me|t\.me)/[^\s<>\"{}|\\^`\[\]]+)",
    re.I,
)

STOP_WORDS = {
    "the", "and", "for", "you", "your", "are", "this", "that", "with", "from",
    "have", "has", "was", "were", "will", "can", "not", "all", "but", "our",
    "out", "any", "into", "been", "only", "via", "per", "now", "one",
}


def message_rule_score(text: str) -> int:
    pts = 0
    for rule_pts, patterns in SCAM_RULE_SPECS:
        if any(rx.search(text) for rx in patterns):
            pts += rule_pts
    links = URL_EXTRACT_RX.findall(text)
    if links:
        has_short_or_ip = any(
            re.search(r"(bit\.ly|tinyurl\.com|t\.co|rb\.gy|cutt\.ly|shorturl\.at|http://|\d+\.\d+\.\d+\.\d+|\.(xyz|top|tk|ml|ga|cf|apk))", l, re.I)
            for l in links
        )
        pts += 22 if has_short_or_ip else 12
    return min(100, pts)


def tokenize_message(text: str) -> list[str]:
    normalized = URL_EXTRACT_RX.sub(" __url__ ", text.lower())
    normalized = re.sub(r"\d+", " __num__ ", normalized)
    words = re.findall(r"[a-z_]+", normalized)
    filtered = [w for w in words if len(w) >= 2 and w not in STOP_WORDS]
    tokens = list(filtered)
    for i in range(len(filtered) - 1):
        tokens.append(f"{filtered[i]}_{filtered[i + 1]}")
    return tokens


def extract_msg_meta_features(text: str, channel: str) -> list[float]:
    links = URL_EXTRACT_RX.findall(text)
    has_url = 1.0 if links else 0.0
    has_risky_url = 1.0 if any(
        re.search(r"(bit\.ly|tinyurl\.com|t\.co|rb\.gy|cutt\.ly|shorturl\.at|http://|\d+\.\d+\.\d+\.\d+|\.(xyz|top|tk|ml|ga|cf|apk))", l, re.I)
        for l in links
    ) else 0.0
    has_imperative_share = 1.0 if re.search(r"\b(share|send|provide|enter|click|scan|pay|transfer)\b", text, re.I) else 0.0
    has_protective_negation = 1.0 if re.search(r"\b(do\s+not\s+share|never\s+share|ignore\s+calls|if\s+not\s+done\s+by\s+you|no\s+action\s+is\s+required|never\s+enter)\b", text, re.I) else 0.0
    exclam_norm = min(text.count("!"), 4) / 4.0
    return [has_url, has_risky_url, has_imperative_share, has_protective_negation, exclam_norm]


MSG_META_NAMES = [
    "meta_has_url",
    "meta_has_risky_url",
    "meta_imperative_action",
    "meta_protective_warning",
    "meta_exclamation_density",
]


# ---------------------------------------------------------------------------
# Pure-Python L2 Logistic Regression & Evaluation Metrics
# ---------------------------------------------------------------------------
def sigmoid(z: float) -> float:
    if z >= 35.0:
        return 1.0
    if z <= -35.0:
        return 0.0
    return 1.0 / (1.0 + math.exp(-z))


def fit_logistic_regression(
    X: list[list[float]],
    y: list[int],
    l2_lambda: float = 0.03,
    lr: float = 0.4,
    epochs: int = 1200,
) -> tuple[list[float], float]:
    n = len(X)
    d = len(X[0])
    w = [0.0] * d
    b = 0.0

    for _ in range(epochs):
        grad_w = [0.0] * d
        grad_b = 0.0
        for xi, yi in zip(X, y):
            z = sum(wj * xj for wj, xj in zip(w, xi)) + b
            err = sigmoid(z) - yi
            grad_b += err
            for j, xj in enumerate(xi):
                if xj != 0.0:
                    grad_w[j] += err * xj

        inv_n = 1.0 / n
        b -= lr * (grad_b * inv_n)
        for j in range(d):
            w[j] -= lr * (grad_w[j] * inv_n + l2_lambda * w[j])

    return w, b


def predict_proba(X: list[list[float]], w: list[float], b: float) -> list[float]:
    return [sigmoid(sum(wj * xj for wj, xj in zip(w, xi)) + b) for xi in X]


def compute_roc_auc(y_true: list[int], y_scores: list[float]) -> float:
    pos = [s for y, s in zip(y_true, y_scores) if y == 1]
    neg = [s for y, s in zip(y_true, y_scores) if y == 0]
    if not pos or not neg:
        return 0.5
    wins = 0.0
    total = len(pos) * len(neg)
    for sp in pos:
        for sn in neg:
            if sp > sn:
                wins += 1.0
            elif sp == sn:
                wins += 0.5
    return round(wins / total, 4)


def compute_metrics(y_true: list[int], y_scores: list[float], threshold: float) -> dict:
    tp = fp = tn = fn = 0
    for yt, sc in zip(y_true, y_scores):
        pred = 1 if sc >= threshold else 0
        if yt == 1 and pred == 1:
            tp += 1
        elif yt == 0 and pred == 1:
            fp += 1
        elif yt == 0 and pred == 0:
            tn += 1
        else:
            fn += 1

    total = max(1, tp + fp + tn + fn)
    accuracy = (tp + tn) / total
    precision = tp / max(1, tp + fp)
    recall = tp / max(1, tp + fn)
    f1 = (2 * precision * recall) / max(1e-9, precision + recall)
    fpr = fp / max(1, fp + tn)
    roc_auc = compute_roc_auc(y_true, y_scores)

    return {
        "accuracy": round(accuracy, 4),
        "precision": round(precision, 4),
        "recall": round(recall, 4),
        "f1Score": round(f1, 4),
        "falsePositiveRate": round(fpr, 4),
        "rocAuc": roc_auc,
        "confusionMatrix": {"tp": tp, "fp": fp, "tn": tn, "fn": fn},
    }


def stratified_split(items: list[dict], test_ratio: float = 0.25, seed: int = 42) -> tuple[list[dict], list[dict]]:
    rng = random.Random(seed)
    pos = [x for x in items if int(x["label"]) == 1]
    neg = [x for x in items if int(x["label"]) == 0]
    rng.shuffle(pos)
    rng.shuffle(neg)
    n_pos_test = max(1, round(len(pos) * test_ratio))
    n_neg_test = max(1, round(len(neg) * test_ratio))
    test = pos[:n_pos_test] + neg[:n_neg_test]
    train = pos[n_pos_test:] + neg[n_neg_test:]
    rng.shuffle(train)
    rng.shuffle(test)
    return train, test


def stratified_k_fold_indices(labels: list[int], k: int = 5, seed: int = 42) -> list[list[int]]:
    rng = random.Random(seed)
    pos_idx = [i for i, y in enumerate(labels) if y == 1]
    neg_idx = [i for i, y in enumerate(labels) if y == 0]
    rng.shuffle(pos_idx)
    rng.shuffle(neg_idx)
    folds = [[] for _ in range(k)]
    for idx, i in enumerate(pos_idx):
        folds[idx % k].append(i)
    for idx, i in enumerate(neg_idx):
        folds[idx % k].append(i)
    return folds


def build_tfidf_vocab(texts: list[str], max_features: int = 120) -> tuple[list[str], list[float]]:
    n_docs = len(texts)
    df: Counter[str] = Counter()
    tf_total: Counter[str] = Counter()
    for t in texts:
        toks = tokenize_message(t)
        tf_total.update(toks)
        df.update(set(toks))

    # Keep terms occurring in >= 2 docs and <= 75% of docs, ranked by df/tf richness
    candidates = [
        term for term, freq in df.items()
        if freq >= 2 and freq <= max(2, int(0.75 * n_docs))
    ]
    candidates.sort(key=lambda term: (-df[term], -tf_total[term], term))
    vocab = candidates[:max_features]
    idf = [round(math.log((1.0 + n_docs) / (1.0 + df[term])) + 1.0, 6) for term in vocab]
    return vocab, idf


def vectorize_message(text: str, channel: str, vocab_idx: dict[str, int], idf: list[float]) -> list[float]:
    toks = tokenize_message(text)
    counts = Counter(toks)
    vec = [0.0] * len(vocab_idx)
    for term, cnt in counts.items():
        idx = vocab_idx.get(term)
        if idx is not None:
            tf = 1.0 + math.log(cnt)
            vec[idx] = tf * idf[idx]
    norm = math.sqrt(sum(v * v for v in vec))
    if norm > 0.0:
        vec = [v / norm for v in vec]
    return vec + extract_msg_meta_features(text, channel)


def train_and_evaluate_urls() -> dict:
    with URL_CSV.open("r", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))

    train_rows, test_rows = stratified_split(rows, test_ratio=0.25, seed=42)

    X_train, y_train = [], []
    for r in train_rows:
        feats, _ = extract_url_features_and_rule_score(r["url"])
        X_train.append(feats)
        y_train.append(int(r["label"]))

    X_test, y_test, rule_scores_test = [], [], []
    for r in test_rows:
        feats, r_score = extract_url_features_and_rule_score(r["url"])
        X_test.append(feats)
        y_test.append(int(r["label"]))
        rule_scores_test.append(r_score / 100.0)

    w, b = fit_logistic_regression(X_train, y_train, l2_lambda=0.015, lr=0.6, epochs=1500)
    ml_probs_test = predict_proba(X_test, w, b)

    # 5-fold CV on full dataset
    all_X, all_y = [], []
    for r in rows:
        feats, _ = extract_url_features_and_rule_score(r["url"])
        all_X.append(feats)
        all_y.append(int(r["label"]))

    folds = stratified_k_fold_indices(all_y, k=5, seed=42)
    cv_f1s = []
    for k_idx in range(5):
        val_set = set(folds[k_idx])
        tr_X = [all_X[i] for i in range(len(all_X)) if i not in val_set]
        tr_y = [all_y[i] for i in range(len(all_y)) if i not in val_set]
        va_X = [all_X[i] for i in folds[k_idx]]
        va_y = [all_y[i] for i in folds[k_idx]]
        fw, fb = fit_logistic_regression(tr_X, tr_y, l2_lambda=0.015, lr=0.6, epochs=1200)
        f_probs = predict_proba(va_X, fw, fb)
        cv_f1s.append(compute_metrics(va_y, f_probs, 0.5)["f1Score"])

    baseline_metrics = compute_metrics(y_test, rule_scores_test, 0.25)
    ml_metrics = compute_metrics(y_test, ml_probs_test, 0.50)

    # Fit final exported weights on train split (preserving strict holdout validity)
    paired_weights = sorted(
        [
            {"feature": name, "weight": round(weight, 4)}
            for name, weight in zip(URL_FEATURE_NAMES, w)
        ],
        key=lambda item: abs(item["weight"]),
        reverse=True,
    )

    return {
        "model": {
            "featureNames": URL_FEATURE_NAMES,
            "weights": [round(val, 6) for val in w],
            "bias": round(b, 6),
        },
        "benchmark": {
            "datasetSize": len(rows),
            "trainSize": len(train_rows),
            "testSize": len(test_rows),
            "positiveSamples": sum(all_y),
            "negativeSamples": len(all_y) - sum(all_y),
            "crossVal5FoldF1": round(sum(cv_f1s) / len(cv_f1s), 4),
            "baselineRuleEngine": baseline_metrics,
            "logisticRegression": ml_metrics,
            "topFeatures": paired_weights[:8],
        },
    }


def train_and_evaluate_messages() -> dict:
    with MSG_CSV.open("r", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))

    train_rows, test_rows = stratified_split(rows, test_ratio=0.25, seed=42)

    train_texts = [r["text"] for r in train_rows]
    vocab, idf = build_tfidf_vocab(train_texts, max_features=120)
    vocab_idx = {term: idx for idx, term in enumerate(vocab)}

    X_train = [vectorize_message(r["text"], r["channel"], vocab_idx, idf) for r in train_rows]
    y_train = [int(r["label"]) for r in train_rows]

    X_test = [vectorize_message(r["text"], r["channel"], vocab_idx, idf) for r in test_rows]
    y_test = [int(r["label"]) for r in test_rows]
    rule_scores_test = [message_rule_score(r["text"]) / 100.0 for r in test_rows]

    w, b = fit_logistic_regression(X_train, y_train, l2_lambda=0.01, lr=0.8, epochs=1500)
    ml_probs_test = predict_proba(X_test, w, b)

    # 5-fold CV (recomputing vocab inside each fold to prevent any data leakage)
    all_y = [int(r["label"]) for r in rows]
    folds = stratified_k_fold_indices(all_y, k=5, seed=42)
    cv_f1s = []
    for k_idx in range(5):
        val_set = set(folds[k_idx])
        tr_rows = [rows[i] for i in range(len(rows)) if i not in val_set]
        va_rows = [rows[i] for i in folds[k_idx]]
        f_vocab, f_idf = build_tfidf_vocab([r["text"] for r in tr_rows], max_features=120)
        f_vidx = {t: i for i, t in enumerate(f_vocab)}
        tr_X = [vectorize_message(r["text"], r["channel"], f_vidx, f_idf) for r in tr_rows]
        tr_y = [int(r["label"]) for r in tr_rows]
        va_X = [vectorize_message(r["text"], r["channel"], f_vidx, f_idf) for r in va_rows]
        va_y = [int(r["label"]) for r in va_rows]
        fw, fb = fit_logistic_regression(tr_X, tr_y, l2_lambda=0.01, lr=0.8, epochs=1200)
        f_probs = predict_proba(va_X, fw, fb)
        cv_f1s.append(compute_metrics(va_y, f_probs, 0.5)["f1Score"])

    baseline_metrics = compute_metrics(y_test, rule_scores_test, 0.25)
    ml_metrics = compute_metrics(y_test, ml_probs_test, 0.50)

    all_feature_names = vocab + MSG_META_NAMES
    paired_weights = sorted(
        [
            {"feature": name, "weight": round(weight, 4)}
            for name, weight in zip(all_feature_names, w)
        ],
        key=lambda item: abs(item["weight"]),
        reverse=True,
    )

    return {
        "model": {
            "vocab": vocab,
            "idf": idf,
            "metaFeatureNames": MSG_META_NAMES,
            "weights": [round(val, 6) for val in w],
            "bias": round(b, 6),
        },
        "benchmark": {
            "datasetSize": len(rows),
            "trainSize": len(train_rows),
            "testSize": len(test_rows),
            "positiveSamples": sum(all_y),
            "negativeSamples": len(all_y) - sum(all_y),
            "vocabSize": len(vocab),
            "crossVal5FoldF1": round(sum(cv_f1s) / len(cv_f1s), 4),
            "baselineRuleEngine": baseline_metrics,
            "logisticRegression": ml_metrics,
            "topFeatures": paired_weights[:10],
        },
    }


def main() -> None:
    url_bundle = train_and_evaluate_urls()
    msg_bundle = train_and_evaluate_messages()

    ml_models_payload = {
        "version": "1.0.0",
        "methodology": "L2-regularized Logistic Regression (75/25 stratified holdout + 5-fold CV)",
        "urlModel": url_bundle["model"],
        "messageModel": msg_bundle["model"],
        "evaluation": {
            "url": url_bundle["benchmark"],
            "message": msg_bundle["benchmark"],
        },
    }

    SRC_OUT.parent.mkdir(parents=True, exist_ok=True)
    SRC_OUT.write_text(json.dumps(ml_models_payload, indent=2) + "\n", encoding="utf-8")

    REPORT_OUT.write_text(
        json.dumps(ml_models_payload["evaluation"], indent=2) + "\n", encoding="utf-8"
    )

    print("URL Model Holdout Evaluation:")
    print(json.dumps(url_bundle["benchmark"], indent=2))
    print("\nMessage Model Holdout Evaluation:")
    print(json.dumps(msg_bundle["benchmark"], indent=2))


if __name__ == "__main__":
    main()
