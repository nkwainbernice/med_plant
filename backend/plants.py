from database import plants_collection


def add_plant(plant):
    result = plants_collection.insert_one(plant)
    return str(result.inserted_id)


def get_plant_by_name(name):
    return plants_collection.find_one(
        {"name": {"$regex": f"^{name}$", "$options": "i"}}
    )