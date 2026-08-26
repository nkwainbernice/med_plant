from database import plants_collection


plant = {
    "name": "Aloe vera",
    "scientific_name": "Aloe barbadensis",
    "description": "A succulent plant traditionally used in various medicinal and cosmetic preparations.",
    "benefits": [
        "Traditional skin care",
        "Traditionally used for minor skin applications"
    ],
    "uses": [
        "Skin preparations",
        "Traditional herbal preparations"
    ],
    "precautions": [
        "Use medicinal preparations according to appropriate safety guidance."
    ]
}


result = plants_collection.insert_one(plant)

print("Plant added successfully!")
print("ID:", result.inserted_id)