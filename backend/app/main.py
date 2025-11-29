from fastapi import FastAPI
from .routers import analysis

app = FastAPI(title="Map2market backend")

app.include_router(analysis.router)

@app.get("/")
def home():
    return {"message": "Map2market backend Running"}
