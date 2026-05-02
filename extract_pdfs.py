from pypdf import PdfReader
import glob

pdfs = [
    "reference_materials/Avon bunk bed 2.0_compressed.pdf",
    "reference_materials/Avon Decor canteen_compressed.pdf",
    "reference_materials/Avon School Bench_compressed.pdf",
    "reference_materials/Avon Decor QS Series_compressed.pdf"
]

for pdf in pdfs:
    try:
        reader = PdfReader(pdf)
        print(f"--- {pdf} ---")
        for i, page in enumerate(reader.pages):
            text = page.extract_text()
            if text.strip():
                print(f"Page {i+1}: {text.strip()}")
    except Exception as e:
        print(f"Failed {pdf}: {e}")
