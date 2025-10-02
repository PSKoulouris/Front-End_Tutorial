import json
from pathlib import Path

# Folder with text documents
input_folder = Path(r"C:\Users\phili\OneDrive\Documents\Front end\DATA")
output_file = input_folder / "data_details.json"

# List to collect all full JSON records
all_data = []

# Loop through all .txt files in the folder
for file in input_folder.glob("*.txt"):
    try:
        with file.open("r", encoding="utf-8") as f:
            data = json.load(f)
            all_data.append(data)
    except Exception as e:
        print(f"⚠️ Failed to process {file.name}: {e}")

# Create final structure
final_json = {"data": all_data}

# Save to output JSON file
with output_file.open("w", encoding="utf-8") as out:
    json.dump(final_json, out, indent=2)

print(f"✅ All data saved to: {output_file}")
