import os, glob, gzip, json
import pandas as pd

# ✅ Update this path to match your extracted dataset folder
DATASET_DIR = r"F:\aura-project\dataset\listings\metadata"
OUTPUT_FILE = r"F:\aura-project\backend\processed_listings.csv"

# ✅ Define sustainability keywords
SUSTAINABLE_KEYWORDS = ["eco-friendly", "recyclable", "biodegradable", "sustainable", "organic", "compostable"]
UNSUSTAINABLE_KEYWORDS = ["plastic", "disposable", "single-use", "non-recyclable", "polluting"]

def get_label(text) -> str:
    """
    Assign sustainability label based on keywords.
    Handles text that may be a list, string, or None.
    """
    # Convert list → string safely
    if isinstance(text, list):
        text = " ".join(map(str, text))
    elif not isinstance(text, str):
        text = str(text)

    text_lower = text.lower()

    if any(word in text_lower for word in SUSTAINABLE_KEYWORDS):
        return "sustainable"
    elif any(word in text_lower for word in UNSUSTAINABLE_KEYWORDS):
        return "unsustainable"
    else:
        return "neutral"

def process_file(file_path):
    """Read a gzipped JSON file and extract product text + labels."""
    records = []
    try:
        with gzip.open(file_path, "rt", encoding="utf-8") as f:
            for line in f:
                try:
                    obj = json.loads(line)
                    text = obj.get("item_name", "")
                    label = get_label(text)
                    records.append({"product_text": text, "sustainability_label": label})
                except Exception as e:
                    print(f"⚠️ Error parsing record in {file_path}: {e}")
    except Exception as e:
        print(f"⚠️ Error opening {file_path}: {e}")
    return records

def main():
    print("Looking inside:", DATASET_DIR)
    files = glob.glob(os.path.join(DATASET_DIR, "listings_*.json.gz"))
    print(f"Found {len(files)} files")

    all_records = []
    for fpath in files:
        print("Reading:", fpath)
        all_records.extend(process_file(fpath))

    print("Total records loaded:", len(all_records))

    if not all_records:
        print("⚠️ No records found. Please check dataset folder.")
        return

    # Save processed data
    df = pd.DataFrame(all_records)
    df.to_csv(OUTPUT_FILE, index=False)
    print(f"✅ Finished. Processed data saved to {OUTPUT_FILE}")

    # Show a sample for verification
    print("\n📊 Sample rows:")
    print(df.sample(min(5, len(df))))

if __name__ == "__main__":
    main()
