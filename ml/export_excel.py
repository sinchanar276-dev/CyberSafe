"""Generate a multi-sheet Excel (.xlsx) workbook for CyberSafe ML datasets and benchmarks.

Uses Python standard library only (csv, json, zipfile, xml) so it runs reproducibly anywhere.
Outputs:
  - ml/cybersafe_datasets.xlsx
  - public/cybersafe_datasets.xlsx (served directly by the web app for one-click download)
"""

import csv
import json
import re
import zipfile
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
ML_DIR = ROOT / "ml"
PUBLIC_DIR = ROOT / "public"

INVALID_XML_CHARS_RX = re.compile(r"[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]")


def clean_str(val: object) -> str:
    return INVALID_XML_CHARS_RX.sub("", str(val))


def col_letter(idx: int) -> str:
    """Convert 1-based column index to Excel column letters (1 -> A, 27 -> AA)."""
    letters = []
    n = idx
    while n > 0:
        n, rem = divmod(n - 1, 26)
        letters.append(chr(65 + rem))
    return "".join(reversed(letters))


def build_sheet_xml(
    rows: list[list[object]],
    col_widths: list[float],
    bold_header: bool = True,
) -> str:
    cols_xml = "".join(
        f'<col min="{i}" max="{i}" width="{w}" customWidth="1"/>'
        for i, w in enumerate(col_widths, start=1)
    )

    row_xml_parts: list[str] = []
    for r_idx, row in enumerate(rows, start=1):
        cells: list[str] = []
        style_attr = ' s="1"' if (bold_header and r_idx == 1) else ""
        for c_idx, val in enumerate(row, start=1):
            ref = f"{col_letter(c_idx)}{r_idx}"
            if isinstance(val, (int, float)) and not isinstance(val, bool):
                cells.append(f'<c r="{ref}"{style_attr}><v>{val}</v></c>')
            else:
                text = escape(clean_str(val))
                cells.append(
                    f'<c r="{ref}" t="inlineStr"{style_attr}>'
                    f'<is><t xml:space="preserve">{text}</t></is></c>'
                )
        row_xml_parts.append(f'<row r="{r_idx}">{"".join(cells)}</row>')

    return (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<sheetViews><sheetView workbookViewId="0">'
        '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>'
        "</sheetView></sheetViews>"
        f"<cols>{cols_xml}</cols>"
        f'<sheetData>{"".join(row_xml_parts)}</sheetData>'
        "</worksheet>"
    )


def build_xlsx(sheets: list[tuple[str, list[list[object]], list[float]]], out_path: Path) -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)

    content_types_overrides = "".join(
        f'<Override PartName="/xl/worksheets/sheet{i}.xml" '
        'ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
        for i in range(1, len(sheets) + 1)
    )
    content_types_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
        '<Default Extension="xml" ContentType="application/xml"/>'
        '<Override PartName="/xl/workbook.xml" '
        'ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
        '<Override PartName="/xl/styles.xml" '
        'ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
        f"{content_types_overrides}"
        "</Types>"
    )

    root_rels_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        '<Relationship Id="rId1" '
        'Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" '
        'Target="xl/workbook.xml"/>'
        "</Relationships>"
    )

    workbook_sheets_xml = "".join(
        f'<sheet name="{escape(name)}" sheetId="{i}" r:id="rId{i}"/>'
        for i, (name, _, _) in enumerate(sheets, start=1)
    )
    workbook_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
        f"<sheets>{workbook_sheets_xml}</sheets>"
        "</workbook>"
    )

    sheet_rels_xml = "".join(
        f'<Relationship Id="rId{i}" '
        'Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" '
        f'Target="worksheets/sheet{i}.xml"/>'
        for i in range(1, len(sheets) + 1)
    )
    styles_rel_id = len(sheets) + 1
    workbook_rels_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        f"{sheet_rels_xml}"
        f'<Relationship Id="rId{styles_rel_id}" '
        'Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" '
        'Target="styles.xml"/>'
        "</Relationships>"
    )

    styles_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<fonts count="2">'
        '<font><sz val="11"/><name val="Calibri"/></font>'
        '<font><b/><sz val="11"/><color rgb="FF0F172A"/><name val="Calibri"/></font>'
        "</fonts>"
        '<fills count="3">'
        '<fill><patternFill patternType="none"/></fill>'
        '<fill><patternFill patternType="gray125"/></fill>'
        '<fill><patternFill patternType="solid"><fgColor rgb="FFE2E8F0"/></patternFill></fill>'
        "</fills>"
        '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
        '<cellXfs count="2">'
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
        '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>'
        "</cellXfs>"
        "</styleSheet>"
    )

    with zipfile.ZipFile(out_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml", content_types_xml)
        zf.writestr("_rels/.rels", root_rels_xml)
        zf.writestr("xl/workbook.xml", workbook_xml)
        zf.writestr("xl/_rels/workbook.xml.rels", workbook_rels_xml)
        zf.writestr("xl/styles.xml", styles_xml)
        for i, (_, rows, widths) in enumerate(sheets, start=1):
            zf.writestr(f"xl/worksheets/sheet{i}.xml", build_sheet_xml(rows, widths))


def main() -> None:
    url_rows: list[list[object]] = [["id", "url", "label", "class_name", "category"]]
    with (ML_DIR / "url_dataset.csv").open("r", encoding="utf-8", newline="") as f:
        for idx, row in enumerate(csv.DictReader(f), start=1):
            lbl = int(row["label"])
            url_rows.append([
                idx,
                row["url"],
                lbl,
                "phishing" if lbl == 1 else "benign",
                row["category"],
            ])

    msg_rows: list[list[object]] = [["id", "channel", "text", "label", "class_name", "category"]]
    with (ML_DIR / "message_dataset.csv").open("r", encoding="utf-8", newline="") as f:
        for idx, row in enumerate(csv.DictReader(f), start=1):
            lbl = int(row["label"])
            msg_rows.append([
                idx,
                row["channel"],
                row["text"],
                lbl,
                "scam" if lbl == 1 else "benign",
                row["category"],
            ])

    eval_data = json.loads((ML_DIR / "evaluation_report.json").read_text(encoding="utf-8"))
    summary_rows: list[list[object]] = [
        [
            "task",
            "model",
            "dataset_size",
            "train_size",
            "holdout_test_size",
            "cv_5fold_f1",
            "accuracy",
            "precision",
            "recall",
            "f1_score",
            "false_positive_rate",
            "roc_auc",
            "tp",
            "fp",
            "tn",
            "fn",
        ]
    ]

    for task_key, task_label in [("url", "URL Phishing Detection"), ("message", "Scam Message Detection")]:
        section = eval_data[task_key]
        for model_key, model_label in [
            ("baselineRuleEngine", "Rule-Based Baseline"),
            ("logisticRegression", "L2 Logistic Regression"),
        ]:
            m = section[model_key]
            cm = m["confusionMatrix"]
            summary_rows.append([
                task_label,
                model_label,
                section["datasetSize"],
                section["trainSize"],
                section["testSize"],
                section["crossVal5FoldF1"] if model_key == "logisticRegression" else "-",
                m["accuracy"],
                m["precision"],
                m["recall"],
                m["f1Score"],
                m["falsePositiveRate"],
                m["rocAuc"],
                cm["tp"],
                cm["fp"],
                cm["tn"],
                cm["fn"],
            ])

    sheets: list[tuple[str, list[list[object]], list[float]]] = [
        ("URL_Dataset", url_rows, [8, 62, 10, 14, 24]),
        ("Message_Dataset", msg_rows, [8, 12, 85, 10, 14, 24]),
        (
            "Evaluation_Summary",
            summary_rows,
            [24, 22, 14, 12, 16, 12, 12, 12, 12, 12, 18, 12, 8, 8, 8, 8],
        ),
    ]

    ml_xlsx = ML_DIR / "cybersafe_datasets.xlsx"
    public_xlsx = PUBLIC_DIR / "cybersafe_datasets.xlsx"
    build_xlsx(sheets, ml_xlsx)
    build_xlsx(sheets, public_xlsx)
    print(
        f"Generated {ml_xlsx} and {public_xlsx} "
        f"(URL rows: {len(url_rows) - 1}, Message rows: {len(msg_rows) - 1})."
    )


if __name__ == "__main__":
    main()
