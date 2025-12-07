import os, json, time
from groq import Groq
from dotenv import load_dotenv

# Load .env from backend/ automatically
load_dotenv()

# Load Groq Key
GROQ_KEY = os.getenv("GROQ_MARKET_RISK_KEY")

# IMPORTANT:
# Never crash FastAPI during import. Only warn.
if not GROQ_KEY:
    print("⚠ WARNING: GROQ_MARKET_RISK_KEY is missing. Persona agent will fail when executed.")
    GROQ_KEY = ""  # Prevents crash on import

# Create client (even with empty key, handled later)
client = Groq(api_key=GROQ_KEY)

def generate_market_context(user_data: dict):

    # If key missing → fail safely during runtime
    if GROQ_KEY == "":
        raise RuntimeError("GROQ_MARKET_RISK_KEY missing — cannot run persona agent.")

    prompt = f"""
You are the Market Context Agent for MAP2MARKET.

Convert this into a structured business persona.

User Input:
{user_data}

Output STRICT JSON in this format:
{{
  "business_idea": "",
  "core_target": "",
  "proper_idea_background": "",
  "local_context": "",
  "primary_pain_point": "",
  "competitive_factor": ""
}}

Field Guidelines:
- business_idea: A descriptive 2-4 word phrase summarizing the business
- core_target: Who are the primary customers (1 line)
- proper_idea_background: A brief 1-2 sentence explanation of what this business does, its value proposition, and what makes it unique. DO NOT include dates or establishment years. Focus on describing the business concept clearly.
- local_context: Key characteristics of the target location(s) relevant to this business (1 line)
- primary_pain_point: Main problem this business solves for customers (1 line)
- competitive_factor: What gives this business an edge over competitors (1 line)

Rules:
- No explanations outside the JSON
- Keep each field concise but informative
- Focus on the actual business idea provided by the user
"""

    # Retry mechanism
    for attempt in range(3):
        try:
            response = client.chat.completions.create(
                model="llama-3.1-8b-instant",  # Smaller model with higher rate limits
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3
            )

            return json.loads(response.choices[0].message.content)

        except Exception as e:
            print("Retrying Persona Agent...", e)
            time.sleep(2)

    raise RuntimeError("Persona Agent failed after retries.")
