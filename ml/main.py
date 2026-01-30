import os
import io
import requests
import joblib
import numpy as np
import pandas as pd
import tensorflow as tf
import google.generativeai as genai
from PIL import Image
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# ======================================================
# App init
# ======================================================
app = FastAPI(title="Crop Intelligence API", version="1.0")

# ======================================================
# Environment variables (REQUIRED)
# ======================================================
OPENWEATHER_API_KEY = os.getenv('OPENWEATHER_API_KEY')
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')

if not OPENWEATHER_API_KEY or not GEMINI_API_KEY:
    raise RuntimeError("Missing required API keys. Please check your .env file.")

genai.configure(api_key=GEMINI_API_KEY)

# ======================================================
# Model paths
# ======================================================
DISEASE_MODEL_PATH = "crop_disease_mobilenet.h5"
CROP_MODEL_PATH = "crop_recommendation_rf.pkl"

# ======================================================
# Load models ONCE
# ======================================================
try:
    disease_model = tf.keras.models.load_model(DISEASE_MODEL_PATH)
except Exception as e:
    raise RuntimeError(f"Disease model load failed: {e}")

try:
    crop_model = joblib.load(CROP_MODEL_PATH)
except Exception as e:
    raise RuntimeError(f"Crop model load failed: {e}")

# ======================================================
# Constants
# ======================================================
CLASS_NAMES = [
    "Pepper__bell___Bacterial_spot",
    "Pepper__bell___healthy",
    "Potato___Early_blight",
    "Potato___Late_blight",
    "Potato___healthy",
    "Tomato_Bacterial_spot",
    "Tomato_Early_blight",
    "Tomato_Late_blight",
    "Tomato_Leaf_Mold",
    "Tomato_Septoria_leaf_spot",
    "Tomato_Spider_mites_Two_spotted_spider_mite",
    "Tomato__Target_Spot",
    "Tomato__Tomato_YellowLeaf__Curl_Virus",
    "Tomato__Tomato_mosaic_virus",
    "Tomato_healthy"
]

# ======================================================
# Utils
# ======================================================
def preprocess_image(image_bytes: bytes) -> np.ndarray:
    try:
        img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid image file")

    img = img.resize((224, 224))
    arr = preprocess_input(np.array(img))
    return np.expand_dims(arr, axis=0)


def get_weather(city: str):
    url = (
        "https://api.openweathermap.org/data/2.5/weather"
        f"?q={city},IN&appid={OPENWEATHER_API_KEY}&units=metric"
    )

    r = requests.get(url, timeout=10)
    data = r.json()

    if data.get("cod") != 200:
        raise HTTPException(status_code=400, detail="Weather data unavailable")

    temperature = data["main"]["temp"]
    humidity = data["main"]["humidity"]
    rainfall = data.get("rain", {}).get("1h", 0.0) * 24

    return temperature, humidity, rainfall


def get_soil_features(soil_type: str, place: str, state: str):
    prompt = f"""
Estimate average soil nutrient values for India.

Soil type: {soil_type}
Location: {place}, {state}

Return strictly in this format:
N:<number>
P:<number>
K:<number>
ph:<number>
"""

    model = genai.GenerativeModel("gemini-2.5-flash")
    response = model.generate_content(prompt)

    values = {}
    for line in response.text.splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            try:
                values[k.strip().lower()] = float(v.strip())
            except ValueError:
                pass

    required = {"n", "p", "k", "ph"}
    if not required.issubset(values):
        raise HTTPException(status_code=500, detail="Failed to estimate soil data")

    return values["n"], values["p"], values["k"], values["ph"]


def predict_risk(humidity: float) -> str:
    if humidity > 80:
        return "HIGH"
    if humidity > 70:
        return "MEDIUM"
    return "LOW"

# ======================================================
# Schemas
# ======================================================
class CropRequest(BaseModel):
    soil_type: str
    place: str
    state: str

# ======================================================
# Routes
# ======================================================
@app.post("/predict")
async def predict_disease(file: UploadFile = File(...)):
    image_bytes = await file.read()
    input_tensor = preprocess_image(image_bytes)

    predictions = disease_model.predict(input_tensor)
    idx = int(np.argmax(predictions))
    confidence = float(predictions[0][idx] * 100)

    return JSONResponse({
        "disease": CLASS_NAMES[idx],
        "confidence": round(confidence, 2)
    })


@app.post("/recommend-crop")
def recommend_crop(req: CropRequest):
    temperature, humidity, rainfall = get_weather(req.place)
    N, P, K, ph = get_soil_features(req.soil_type, req.place, req.state)

    df = pd.DataFrame([{
        "N": N,
        "P": P,
        "K": K,
        "temperature": temperature,
        "humidity": humidity,
        "ph": ph,
        "rainfall": rainfall
    }])

    crop = crop_model.predict(df)[0]

    return JSONResponse({
        "recommended_crop": crop,
        "risk_level": predict_risk(humidity),
        "weather": {
            "temperature": temperature,
            "humidity": humidity,
            "rainfall": rainfall
        },
        "soil": {
            "N": N,
            "P": P,
            "K": K,
            "ph": ph
        }
    })
