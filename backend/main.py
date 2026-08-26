from fastapi import FastAPI, HTTPException

from database import plants_collection

app = FastAPI(title="Medicinal Plant Recognition API")


@app.get("/")
def root():
    return {"message": "Medicinal Plant API is running"}


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.get("/plants/{plant_name}")
def get_plant(plant_name: str):
    plant = plants_collection.find_one(
        {"name": {"$regex": f"^{plant_name}$", "$options": "i"}},
        {"_id": 0}
    )

    if not plant:
        raise HTTPException(
            status_code=404,
            detail="Plant not found"
        )

    return plant