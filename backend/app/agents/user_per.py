import os, json, time
from groq import Groq

GROQ_KEY = os.getenv("GROQ_MARKET_RISK_KEY")

if not GROQ_KEY:
    raise ValueError("Set GROQ_MARKET_RISK_KEY as environment variable")

client = Groq(api_key=GROQ_KEY)

def generate_market_context(user_data: dict):

    prompt = f"""
You are the Market Context Agent for MAP2MARKET.

Convert this into a structured business persona.
Each field should be ONE line only.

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

Rules:
- business_idea must be a descriptive 2-4 word phrase.
- No explanations. Only JSON.
"""

    for attempt in range(3):
        try:
            response = client.chat.completions.create(
                model="llama-3.3-70b-versatile",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3
            )

            return json.loads(response.choices[0].message.content)

        except Exception as e:
            print("Retrying Persona Agent...", e)
            time.sleep(2)

    raise RuntimeError("Persona Agent failed after retries.")
