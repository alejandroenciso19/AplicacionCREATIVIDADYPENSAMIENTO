from __future__ import annotations

from pathlib import Path
import re
import sys

try:
    import fitz  # PyMuPDF
except Exception as exc:  # pragma: no cover
    print("ERROR: No se pudo importar PyMuPDF (fitz).")
    print("Detalle:", repr(exc))
    sys.exit(1)


def clean(text: str) -> str:
    text = text.replace("\u00a0", " ")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def extract_sample(pdf_path: Path, max_pages: int = 3, max_chars: int = 8000) -> tuple[int, str]:
    doc = fitz.open(pdf_path)
    texts: list[str] = []
    for i in range(min(doc.page_count, max_pages)):
        texts.append(doc.load_page(i).get_text("text"))
    sample = clean("\n".join(texts))
    if len(sample) > max_chars:
        sample = sample[:max_chars] + "\n... (recortado)"
    return doc.page_count, sample


def extract_full(pdf_path: Path) -> tuple[int, str]:
    doc = fitz.open(pdf_path)
    texts: list[str] = []
    for i in range(doc.page_count):
        texts.append(doc.load_page(i).get_text("text"))
    full = clean("\n".join(texts))
    return doc.page_count, full


def main() -> int:
    downloads = Path(r"C:\Users\emanu\Downloads")
    full_mode = "--full" in sys.argv
    args = [a for a in sys.argv[1:] if a != "--full"]

    if args:
        pdfs: list[Path] = []
        for a in args:
            p = Path(a)
            if not p.is_absolute():
                p = downloads / a
            pdfs.append(p)
    else:
        pdfs = [
            downloads / "ACA1.pdf",
            downloads / "ACA 2.pdf",
            downloads / "ACA 3.pdf",
        ]

    for pdf in pdfs:
        print("\n" + "=" * 80)
        print(pdf.name)
        if not pdf.exists():
            print("NO EXISTE en Descargas:", str(pdf))
            continue

        if full_mode:
            page_count, text = extract_full(pdf)
            suffix = "_full"
        else:
            page_count, text = extract_sample(pdf)
            suffix = "_sample"
        print("pages:", page_count)

        out_txt = downloads / f"{pdf.stem}{suffix}.txt"
        out_txt.write_text(text, encoding="utf-8")
        print("Guardado:", out_txt.name)

        lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
        print("-- Primeras lineas (hasta 20) --")
        for ln in lines[:20]:
            print(ln)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
