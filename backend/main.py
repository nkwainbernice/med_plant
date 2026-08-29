from fastapi import FastAPI, HTTPException

g5tbfrom database import find_plant_by_name, plants_collection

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


@app.get("/scan/identify")
def identify_scan():
    """Return the plant currently used by the scan demo."""
    plant = find_plant_by_name("Aloe vera")

    if not plant:
        raise HTTPException(status_code=404, detail="Aloe vera is not seeded")

    return plant