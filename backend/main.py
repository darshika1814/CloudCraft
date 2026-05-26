from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import httpx
import os
from dotenv import load_dotenv
import requests


load_dotenv()

app = FastAPI(title="Weather API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

API_KEY = os.getenv("OPENWEATHER_API_KEY")
BASE_URL = "https://api.openweathermap.org/data/2.5"

def check_api_key():
    if not API_KEY:
        raise HTTPException(
            status_code=500,
            detail="OPENWEATHER_API_KEY not configured. Add it to .env file."
        )

@app.get("/", tags=["Health"])
async def root():
    return {"status": "ok", "message": "Weather API is running"}


@app.get("/weather/{city}", tags=["Weather"])
async def get_current_weather(city: str):
    check_api_key()
    params = {"q": city, "appid": API_KEY, "units": "metric"}
    try: 
        response = requests.get(f"{BASE_URL}/weather", params=params)
        status = response.status_code
        if status == 404:
            raise HTTPException(status_code=404, detail=f"City '{city}' not found.")
        if status == 401:
            raise HTTPException(status_code=401, detail="Invalid API key.")
        if status != 200:
            raise HTTPException(status_code=status, detail="Weather API error.")
        
        data = response.json()
        weather_data = {
            "city": data["name"],
            "temp" : data["main"]["temp"],
            "weather" : data["weather"][0]["main"],
            "feels_like" : data["main"]["feels_like"],
            "temp_min" : data["main"]["temp_min"],
            "temp_max" : data["main"]["temp_max"],
            "pressure" : data["main"]["pressure"],
            "humidity" : data["main"]["humidity"],
            "visibility" : data["visibility"],
            "wind_speed" : data["wind"]["speed"],
            "sunrise" : data["sys"]["sunrise"],
            "sunset" : data["sys"]["sunset"],
            "timezone" : data["timezone"]
            
        }
        return weather_data
    
    except requests.exceptions.RequestException:
        raise HTTPException(status_code=500, detail="Unable to connect to weather service.")

