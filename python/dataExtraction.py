from selenium import webdriver
from selenium.webdriver.common.by import By
import time
from pathlib import Path

# List of IDs to loop through
ids = [425, 426, 427, 428, 434, 502, 540, 543, 546, 549, 551, 552, 625, 626, 627, 628, 667, 710, 711, 712, 713, 714, 715, 716, 717, 718, 721, 727, 728, 747]

# Base URL with placeholder for ID
base_url = "https://perenual.com/api/v2/species/details/{}?key=sk-Y3iq685405063afde11077"

# Folder to save files
output_folder = Path(r"C:\Users\phili\OneDrive\Documents\Front end\DATA")
output_folder.mkdir(parents=True, exist_ok=True)

# Setup Chrome options
options = webdriver.ChromeOptions()
options.add_argument("--start-maximized")

driver = webdriver.Chrome(options=options)

try:
    for plant_id in ids:
        url = base_url.format(plant_id)
        driver.get(url)
        time.sleep(3)  # wait for page to load

        pre_element = driver.find_element(By.TAG_NAME, "pre")
        content = pre_element.text

        file_path = output_folder / f"plant_details_{plant_id}.txt"
        file_path.write_text(content, encoding="utf-8")

        print(f"Saved content for ID {plant_id} to {file_path}")

finally:
    driver.quit()
