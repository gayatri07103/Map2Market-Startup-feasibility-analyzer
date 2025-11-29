# technical_agent_connection.py
import os
import json
import time
import random
from groq import Groq

# Simple keyword-based classifier
TECH_KEYWORDS = [
    "app","mobile","software","web","website","saas","platform","api",
    "backend","frontend","database","cloud","server","data","ai","ml",
    "machine learning","artificial intelligence","automation","iot",
    "robot","blockchain","crypto","devops","it","tech","startup",
    "portal","erp","crm","system","application","chatbot"
]

def is_technical_idea(text: str) -> bool:
    txt = (text or "").lower()
    return any(kw in txt for kw in TECH_KEYWORDS)


class TechnicalAgent:
    """
    This agent now does BOTH:
      - For TECH ideas  -> returns TECHNICAL requirements JSON
      - For NON-TECH    -> returns MARKETING requirements JSON

    It always takes:    market_context (from user_per_ga.generate_market_context)
    It always returns:  a JSON dict with a 'category' field telling which kind it is.
    """

    def __init__(self, model: str = "llama-3.1-8b-instant", api_key: str | None = None):
     if api_key is None:
        api_key = os.environ.get("GROQ_TECH_KEY")

     if not api_key:
        raise ValueError("Groq Technical key missing. Set GROQ_TECH_KEY env var.")

     self.client = Groq(api_key=api_key)
     self.model = model


    def analyze(self, market_context: dict) -> dict | None:
        # Take business_idea from market_context (user persona output)
        idea = market_context.get("business_idea", "")
        location = market_context.get("local_context", "") or ""

        tech = is_technical_idea(idea)

        if tech:
            prompt = f"""
You are a senior technology consultant for the MAP2MARKET system.

Business Idea: {idea}
Location context: {location}

Provide ONLY the TECHNICAL requirements needed to implement this idea.

Return STRICT JSON of the form:

{{
  "category": "technical",
  "recommended_stack": "Clear description of suggested frontend, backend, database and other core technologies.",
  "tools": [
    "Concrete tools required (e.g., VS Code, GitHub, Postman, Docker, CI/CD, monitoring, etc.)"
  ],
  "team": "What technical roles are needed (e.g., 1 frontend dev, 1 backend dev, 1 DevOps, 1 QA, etc.).",
  "cloud_and_infra": "How to host the system (e.g., AWS/GCP/Azure, basic architecture, managed services).",
  "security_and_scalability": "Key technical considerations for security, data protection, and scaling.",
  "development_roadmap": "High-level phased plan (Phase 1 MVP, Phase 2 features, etc.)."
}}

RULES:
- "category" MUST be "technical".
- Do NOT talk about marketing, social media, collaborations, offers, or banners.
- Output ONLY valid JSON, no extra text.
"""
        else:
            prompt = f"""
You are a marketing and growth strategist for the MAP2MARKET system.

Business Idea: {idea}
Location context: {location}

Provide ONLY the MARKETING & PROMOTION requirements needed to grow this business.

Return STRICT JSON of the form:

{{
  "category": "non_technical",
  "instagram": "What type of reels, posts, stories are needed, and posting frequency.",
  "collaborations": "What kind of influencers/partners are needed and what to offer them.",
  "digital_presence": "What online profiles/pages are needed (Google Business, WhatsApp, Swiggy/Zomato if food, etc.) and what info they must contain.",
  "offline_promotion": "What physical materials are needed (banners, posters, flyers, standees, etc.) and where they should be placed.",
  "loyalty_and_offers": "What loyalty system is needed (cards, points, etc.) and example offers (first-visit discount, referral, etc.).",
  "campaign_ideas": "2–3 simple campaign ideas (e.g., launch week offer, student combo, festival special)."
}}

RULES:
- "category" MUST be "non_technical".
- Do NOT give technical stack (no React, Node, database names, etc.).
- Focus on concrete requirements (things they actually have to arrange).
- Output ONLY valid JSON, no extra text.
"""

        # Retry loop
        for attempt in range(3):
            try:
                completion = self.client.chat.completions.create(
                    model=self.model,
                    messages=[{"role": "user", "content": prompt}],
                    temperature=0.7,
                )

                text = completion.choices[0].message.content
                return json.loads(text)

            except json.JSONDecodeError:
                print("TechnicalAgent: JSON parse error. Retrying...")
                time.sleep(1)

            except Exception as e:
                wait = (2 ** attempt) + random.random()
                print(f"TechnicalAgent Error: {e}. Retrying in {wait:.2f}s...")
                time.sleep(wait)

        print("TechnicalAgent: All attempts failed.")
        return None
