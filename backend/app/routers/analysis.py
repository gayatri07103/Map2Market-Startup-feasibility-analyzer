from fastapi import APIRouter
from pydantic import BaseModel
from app.agents import main_main

router = APIRouter()

class AnalysisRequest(BaseModel):
    idea: str
    locations: list[str]

@router.post("/analyze")
def analyze(req: AnalysisRequest):
    main_output = main_main.run_pipeline(req.idea, req.locations)
    return {
        "idea": req.idea,
        "locations": req.locations,
        "output": main_output
    }
