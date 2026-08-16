from fastapi import FastAPI
import pandas as pd
import joblib
from pydantic import BaseModel, Field
from fastapi.middleware.cors import CORSMiddleware

app= FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

COLUMNS = ['latitude', 'longitude', 'price', 'minimum_nights', 'number_of_reviews', 'reviews_per_month', 'calculated_host_listings_count', 'availability_365', 'neighbourhood_group', 'neighbourhood']

# pydantic model for data validation
class Features(BaseModel):
    latitude: float = Field(..., ge= -90, le= 90,description="Latitude of the location")
    longitude: float = Field(..., ge= -180, le= 180,description="Longitude of the location")
    price: float = Field(..., ge= 0, description="Price per night of the room and must be postive")
    minimum_nights: int = Field(..., ge= 1, le= 365, description="Minimum nights to stay ")
    number_of_reviews: int = Field(..., ge= 0, description="Number of reviews ")
    reviews_per_month: float = Field(..., ge= 0, description="Average reviews per month")
    calculated_host_listings_count: int = Field(..., ge= 0, description="Number of listings by the host")
    availability_365: int = Field(..., ge= 0, le= 365, description="Number of days the room is available in a year")
    neighbourhood_group: str = Field(..., min_length= 1, description="Neighborhood group of the room")
    neighbourhood: str = Field(..., min_length= 1, description="Neighborhood of the room")


# Load the trained model
model = joblib.load("Model_Pipeline.pkl")

@app.get('/')
def greet():
    return "This is Nyc Room type prediction model"


@app.post('/predict')
def predict(features: Features):
    row = pd.DataFrame([features.dict()], columns=COLUMNS)
    prediction = model.predict(row)
    probability = model.predict_proba(row)

    return {
        "predicted_room_type": prediction[0],
        "probability": probability.tolist()[0]
    }