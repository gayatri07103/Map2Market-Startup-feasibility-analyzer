# main_main.py

from dotenv import load_dotenv
import os
import json

from user_per import generate_market_context
from market_risk import run_market_agent, run_risk_agent
from technical_agent_connection import TechnicalAgent
from finance_agent_connection import FinanceAgent

# 🔑 Load environment variables from .env
load_dotenv()

# Fetch keys from environment
GROQ_MARKET_RISK_KEY = os.getenv("GROQ_MARKET_RISK_KEY")
GROQ_TECH_KEY = os.getenv("GROQ_TECH_KEY")
TAVILY_KEY = os.getenv("TAVILY_KEY")
GEMINI_FINANCE_KEY = os.getenv("GEMINI_FINANCE_KEY")

# ✅ Safety checks
if not GROQ_MARKET_RISK_KEY:
    raise ValueError("Missing GROQ_MARKET_RISK_KEY in .env")

if not GROQ_TECH_KEY:
    raise ValueError("Missing GROQ_TECH_KEY in .env")

if not TAVILY_KEY:
    raise ValueError("Missing TAVILY_KEY in .env")

if not GEMINI_FINANCE_KEY:
    raise ValueError("Missing GEMINI_FINANCE_KEY in .env")

# ================= USER INPUT =================
user_info = {
    "business_idea": input("Enter your business idea: "),
    "location": input("Enter your city/state: ")
}

# ================= USER PERSONA AGENT =================
print("\n🧠 Running User Persona Agent...")
persona = generate_market_context(user_info)

print("\n✅ Persona Output:")
print(json.dumps(persona, indent=4))

# ================= MARKET RESEARCH AGENT =================
print("\n🔎 Running Market Research Agent...")
market_summary = run_market_agent(persona)

print("\n✅ Market Research Output:")
print(market_summary)

# ================= RISK ANALYSIS AGENT =================
print("\n⚠️ Running Risk Analysis Agent...")
risk_summary = run_risk_agent(persona, market_summary)

print("\n✅ Risk Analysis Output:")
print(risk_summary)

# ================= TECHNICAL AGENT =================
print("\n🛠️ Running Technical Agent...")
tech_agent = TechnicalAgent(
    api_key=GROQ_TECH_KEY
)

tech_output = tech_agent.analyze(persona)

print("\n✅ Technical / Marketing Agent Output:")
print(json.dumps(tech_output, indent=4))

# ================= FINANCE AGENT =================
print("\n💰 Running Finance Agent...")
finance_agent = FinanceAgent(
    api_key=GEMINI_FINANCE_KEY
)

finance_output = finance_agent.analyze(persona)

print("\n✅ Finance Agent Output:")
print(json.dumps(finance_output, indent=4))

# ================= PIPELINE COMPLETE =================
print("\n🎯 FULL MAP2MARKET PIPELINE EXECUTED SUCCESSFULLY ✅")
