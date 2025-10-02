import requests
import json
import os

# API endpoint and headers
url = "https://house-plants2.p.rapidapi.com/id/53417c12-4824-5995-bce0-b81984ebbd1d"
headers = {
    "x-rapidapi-host": "house-plants2.p.rapidapi.com",
    "x-rapidapi-key": "d08d2ca171msh2008e51099cd653p189de6jsn4142cca2f1ee"
}

# Send GET request
response = requests.get(url, headers=headers)

# Check for successful response
if response.status_code == 200:
    data = response.json()

    # Path to save JSON
    file_path = r"C:\Users\phili\OneDrive\Documents\Front end\DATA\housePlants.json"
    os.makedirs(os.path.dirname(file_path), exist_ok=True)

    # Save data to JSON file
    with open(file_path, "w", encoding="utf-8") as file:
        json.dump(data, file, indent=4)

    print("Data successfully saved to:", file_path)
else:
    print("Failed to retrieve data. Status code:", response.status_code)
    print("Response:", response.text)
