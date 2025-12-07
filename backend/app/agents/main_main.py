# app/agents/main_main.py

import os
import json
from dotenv import load_dotenv

from app.agents.user_per import generate_market_context
from app.agents.market_risk import run_market_agent, run_risk_agent
from app.agents.technical_agent_connection import TechnicalAgent
from app.agents.finance_agent_connection import FinanceAgent

load_dotenv()

# Load keys
GROQ_MARKET_RISK_KEY = os.getenv("GROQ_MARKET_RISK_KEY")
GROQ_TECH_KEY = os.getenv("GROQ_TECH_KEY")
TAVILY_KEY = os.getenv("TAVILY_KEY")
GEMINI_FINANCE_KEY = os.getenv("GEMINI_FINANCE_KEY")

def run_pipeline(idea: str, locations: list):
    """
    Runs the FULL Map2Market pipeline and returns a JSON dictionary.
    """

    # Step 1 — Persona
    user_info = {
        "business_idea": idea,
        "location": ", ".join(locations) if locations else ""
    }

    persona = generate_market_context(user_info)

    # Step 2 — Market Research
    market_summary = run_market_agent(persona)

    # Step 3 — Risk Analysis
    risk_summary = run_risk_agent(persona, market_summary)

    # Step 4 — Technical Agent
    tech_agent = TechnicalAgent(api_key=GROQ_TECH_KEY)
    tech_output = tech_agent.analyze(persona)

    # Step 5 — Finance Agent
    finance_agent = FinanceAgent(api_key=GEMINI_FINANCE_KEY)
    finance_output = finance_agent.analyze(persona)
    
    print(f"Finance Agent Output: {finance_output}")  # Debug log
    
    # If Finance Agent fails, provide fallback data
    if finance_output is None:
        print("WARNING: Finance Agent returned None, using fallback data")
        finance_output = {
            "estimated_monthly_costs": {
                "rent": 0.0,
                "staff": 0.0,
                "raw_materials": 0.0,
                "total_cost": 0.0
            },
            "estimated_revenue": 0.0,
            "profitability_summary": "Finance analysis unavailable - API error",
            "financial_risks": ["Unable to generate financial analysis"]
        }

    return {
        "persona": persona,
        "market": market_summary,
        "risk": risk_summary,
        "technical": tech_output,
        "finance": finance_output
    }
