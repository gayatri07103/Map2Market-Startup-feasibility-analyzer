# finance_agent.py
# finance_agent.py
import os
import google.generativeai as genai
import json, time, random
from google.api_core import exceptions

class FinanceAgent:
    def __init__(self, model="gemini-2.5-flash", api_key=None):

        # If api_key not passed, load from environment
        if api_key is None:
            api_key = os.getenv("GEMINI_FINANCE_KEY")

        if not api_key:
            raise ValueError("Missing GEMINI_FINANCE_KEY environment variable")

        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel(model)

    def analyze(self, market_context: dict):
        
        prompt = f"""
You are the Finance Agent for MAP2MARKET.

Use ONLY the following data.

---------------------
MARKET CONTEXT:
---------------------
{json.dumps(market_context, indent=4)}

---------------------



---------------------
TASKS:
1. Estimate rent cost
2. Estimate staff salary
3. Estimate raw materials
4. Estimate total monthly cost
5. Estimate revenue based on expected_daily_customers
6. Give profitability summary
7. Give 2 major financial risks

---------------------
STRICT JSON OUTPUT:
---------------------
{{
    "estimated_monthly_costs": {{
        "rent": float,
        "staff": float,
        "raw_materials": float,
        "total_cost": float
    }},
    "estimated_revenue": float,
    "profitability_summary": "string",
    "financial_risks": ["string", "string"]
}}
"""

        for attempt in range(3):
            try:
                response = self.model.generate_content(
                    prompt,
                    generation_config=genai.types.GenerationConfig(
                        response_mime_type="application/json"
                    )
                )
                result = json.loads(response.text)
                print(f"Finance Agent SUCCESS on attempt {attempt + 1}")
                return result

            except json.JSONDecodeError as e:
                print(f"Finance Agent JSON Error on attempt {attempt + 1}: {e}")
                if attempt < 2:
                    time.sleep(1)
                else:
                    print("Finance Agent: All JSON parse attempts failed")

            except exceptions.ResourceExhausted as e:
                wait = (2 ** attempt) + random.random()
                print(f"Finance Agent Rate limit on attempt {attempt + 1}. Retrying in {wait:.2f}s")
                time.sleep(wait)

            except Exception as e:
                print(f"Finance Agent Error on attempt {attempt + 1}: {type(e).__name__} - {e}")
                if attempt < 2:
                    time.sleep(1)

        print("Finance Agent: All 3 attempts failed, returning None")
        return None
