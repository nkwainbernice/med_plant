import os

from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI")
DATABASE_NAME = os.getenv("DATABASE_NAME", "medic_plant")

if not MONGODB_URI:
    raise ValueError("MONGODB_URI is not set in the .env file")

client = MongoClient(MONGODB_URI)

db = client[DATABASE_NAME]

plants_collection = db["plants"]
users_collection = db["users"]
scan_history_collection = db["scan_history"]


def find_plant_by_name(name: str):
    return plants_collection.find_one(
        {"name": {"$regex": f"^{name}$", "$options": "i"}},
        {"_id": 0},
    )


def test_database():
    try:
        client.admin.command("ping")
        return True
    except Exception as error:
        print("MongoDB connection error:", error)
        return False