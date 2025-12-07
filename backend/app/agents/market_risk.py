from groq import Groq
from tavily import TavilyClient
import os

GROQ_KEY = os.getenv("GROQ_MARKET_RISK_KEY")
TAVILY_KEY = os.getenv("TAVILY_KEY")

client = Groq(api_key=GROQ_KEY)
tavily = TavilyClient(api_key=TAVILY_KEY)


def run_market_agent(market_context):

    business = market_context["business_idea"]
    location = market_context["local_context"]

    query = f"Market demand, competition and trends for {business} in {location}"

    results = tavily.search(query=query, max_results=6)

    web_data = "\n".join([item["content"] for item in results["results"]])

    prompt = f"""
You are a Market Research Agent.

Persona:
{market_context}

Web Data:
{web_data}

Provide structured market insights:
- Demand overview
- Competitor landscape
- Local customer behavior
- Market gap
"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",  # Smaller model with higher rate limits
        messages=[{"role":"user","content":prompt}]
    )

    return response.choices[0].message.content


def run_risk_agent(persona, market_summary):

    prompt = f"""
You are a Risk Analysis Agent.

Persona:
{persona}

Market summary:
{market_summary}

Give output like:
- Overall Risk Score (1-10)
- Market Risk: (3-4 lines)
- Financial Risk: (3-4 lines)
- Location Risk: (3-4 lines)
- Competitive Risk: (3-4 lines)
"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",  # Smaller model with higher rate limits
        messages=[{"role":"user","content":prompt}]
    )

    return response.choices[0].message.content
