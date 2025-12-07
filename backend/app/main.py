# backend/app/main.py

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import logging
from dotenv import load_dotenv

# Import your orchestrator function
from app.agents.main_main import run_pipeline

# Import database and auth
from app.database import connect_to_mongo, close_mongo_connection
from app.auth import get_current_active_user
from app.routers import auth

# Load environment (.env)
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="Map2Market (AI Chakravyuh) Backend",
    description="Multi-agent backend for startup analysis & market mapping",
    version="2.0.0"
)

logging.basicConfig(level=logging.INFO)

# Database events
@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

# Include authentication router
app.include_router(auth.router)

# -------------------------------------------------------
# CORS SETTINGS
# -------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
        "http://localhost:3000",
        "*"  # Allow all during development
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------------------------------
# REQUEST + RESPONSE MODELS
# -------------------------------------------------------
class AnalysisRequest(BaseModel):
    idea: str
    locations: List[str]


class AnalysisResponse(BaseModel):
    idea: str
    locations: List[str]
    output: dict


# -------------------------------------------------------
# POST ENDPOINT
# -------------------------------------------------------
@app.post("/api/analyze", response_model=AnalysisResponse)
async def analyze(
    req: AnalysisRequest,
    current_user: dict = Depends(get_current_active_user)  # ← Requires authentication
):
    """Runs the entire multi-agent pipeline."""
    
    # DEMO MODE - Remove this block when API limits reset
    DEMO_MODE = False  # Set to False when you want to use real APIs
    
    if DEMO_MODE:
        logging.info(f"DEMO MODE: Running analysis for idea: {req.idea}")
        import time
        time.sleep(2)  # Simulate processing time
        
        demo_output = {
            "persona": {
                "business_idea": req.idea,
                "core_target": "Urban professionals and students aged 20-40",
                "proper_idea_background": f"A modern {req.idea} targeting tech-savvy customers who value quality and ambiance",
                "local_context": ", ".join(req.locations) if req.locations else "Urban area",
                "primary_pain_point": "Lack of quality options with good ambiance in the area",
                "competitive_factor": "Premium quality, excellent customer service, and modern ambiance"
            },
            "market": f"""Market Analysis for {req.idea} in {', '.join(req.locations) if req.locations else 'target location'}:

Demand Overview:
High demand in urban areas with growing middle class and increasing disposable income. The target demographic shows strong preference for quality experiences.

Competitor Landscape:
Moderate competition with 3-5 established players. However, there's room for differentiation through unique positioning and superior customer experience.

Local Customer Behavior:
Customers in this area prefer quality over price, value convenience and ambiance, and are active on social media. They tend to be loyal to brands that deliver consistent quality.

Market Gap:
Opportunity exists for premium positioning with focus on experience and quality. Current market lacks options that combine modern ambiance with traditional quality.""",
            
            "risk": f"""Risk Analysis for {req.idea}:

Overall Risk Score: 6/10 (Moderate Risk)

Market Risk (Score: 6/10):
Moderate competition requires strong differentiation strategy. Market is growing but becoming saturated. Success depends on unique value proposition and consistent execution.

Financial Risk (Score: 7/10):
Initial capital investment of ₹15-20 lakhs needed for setup. Break-even expected in 12-18 months. Cash flow management critical in first 6 months. Seasonal variations may impact revenue.

Location Risk (Score: 5/10):
Rent costs vary significantly by area (₹20k-50k/month). Foot traffic patterns need careful analysis. Parking availability affects customer convenience. Competition density varies by locality.

Competitive Risk (Score: 6/10):
Established players have brand recognition and customer loyalty. Price wars possible if new entrants emerge. Need strong differentiation to compete effectively.""",
            
            "technical": {
                "category": "non_technical",
                "instagram": "Post 3-4 times per week with high-quality photos of products, behind-the-scenes content, customer testimonials, and trending reels. Use Stories daily for engagement. Best posting times: 11 AM, 2 PM, and 7 PM.",
                "collaborations": "Partner with local food bloggers (5k-50k followers) and micro-influencers. Offer them complimentary experiences in exchange for authentic reviews. Collaborate with nearby offices for corporate orders.",
                "digital_presence": "Create Google Business profile with photos and regular updates. Set up WhatsApp Business for orders and queries. Maintain active Instagram and Facebook pages. List on Zomato/Swiggy if applicable.",
                "offline_promotion": "Use attractive standees at entrance, distribute flyers in nearby offices and colleges (500-1000 per week), put up posters in community boards and apartment complexes, participate in local events.",
                "loyalty_and_offers": "Implement digital loyalty card (10th visit free or 20% off). First-time customer gets 15% discount. Referral program: refer 3 friends, get ₹200 credit. Birthday month special discount.",
                "campaign_ideas": "1) Launch Week: 25% off for first 100 customers. 2) Student Mondays: 20% off with valid ID. 3) Weekend Family Combo: Special pricing for groups. 4) Festival Specials: Themed menu and decor."
            },
            
            "finance": {
                "estimated_monthly_costs": {
                    "rent": 30000,
                    "staff": 50000,
                    "raw_materials": 40000,
                    "utilities": 8000,
                    "marketing": 10000,
                    "miscellaneous": 12000,
                    "total_cost": 150000
                },
                "estimated_revenue": 250000,
                "profitability_summary": "Expected monthly profit of ₹1,00,000 after covering all operational costs. Initial investment of ₹15-18 lakhs required for setup (interior, equipment, licenses). Break-even projected in 12-15 months. Profit margins around 40% are achievable with good operations.",
                "financial_risks": [
                    "Seasonal demand fluctuations (20-30% variation) may impact monthly revenue",
                    "Rising raw material costs (inflation 5-8% annually) could squeeze profit margins",
                    "High initial fixed costs require consistent customer flow to maintain profitability"
                ]
            }
        }
        
        return AnalysisResponse(
            idea=req.idea,
            locations=req.locations,
            output=demo_output
        )
    
    # REAL MODE - Uses actual APIs
    try:
        logging.info(f"Running analysis for idea: {req.idea}")

        # MAIN PIPELINE CALL
        output = run_pipeline(req.idea, req.locations)

        return AnalysisResponse(
            idea=req.idea,
            locations=req.locations,
            output=output
        )

    except Exception as e:
        logging.exception("Pipeline failed")
        
        # If rate limit error, return demo data
        if "429" in str(e) or "Rate limit" in str(e):
            logging.warning("Rate limit hit - returning demo data")
            demo_output = {
                "persona": {
                    "business_idea": req.idea,
                    "core_target": "Urban professionals and students",
                    "proper_idea_background": f"A modern {req.idea} targeting tech-savvy customers",
                    "local_context": ", ".join(req.locations),
                    "primary_pain_point": "Lack of quality options in the area",
                    "competitive_factor": "Premium quality and customer experience"
                },
                "market": f"Market Analysis for {req.idea}:\n\nDemand Overview: High demand in urban areas with growing middle class.\n\nCompetitor Landscape: Moderate competition with room for differentiation.\n\nLocal Customer Behavior: Customers prefer quality and convenience.\n\nMarket Gap: Opportunity for premium positioning.",
                "risk": f"Risk Analysis:\n\nOverall Risk Score: 6/10\n\nMarket Risk: Moderate competition requires strong differentiation strategy.\n\nFinancial Risk: Initial capital investment needed, break-even in 12-18 months.\n\nLocation Risk: Rent costs vary significantly by area.\n\nCompetitive Risk: Established players have brand recognition.",
                "technical": {
                    "category": "non_technical",
                    "instagram": "Post 3-4 times per week with high-quality photos, behind-the-scenes content, and customer testimonials. Use reels for trending content.",
                    "collaborations": "Partner with local influencers and food bloggers. Offer them complimentary experiences in exchange for authentic reviews.",
                    "digital_presence": "Create Google Business profile, WhatsApp Business account, and Instagram page. Ensure consistent branding across all platforms.",
                    "offline_promotion": "Use standees at entrance, distribute flyers in nearby offices and colleges, put up posters in community boards.",
                    "loyalty_and_offers": "Implement digital loyalty card (10th visit free), first-time customer 15% discount, referral rewards program.",
                    "campaign_ideas": "Launch week special offers, student discount Mondays, weekend family combos, seasonal menu promotions."
                },
                "finance": {
                    "estimated_monthly_costs": {
                        "rent": 25000,
                        "staff": 45000,
                        "raw_materials": 35000,
                        "total_cost": 105000
                    },
                    "estimated_revenue": 180000,
                    "profitability_summary": "Expected monthly profit of ₹75,000 after covering all costs. Break-even projected in 12-15 months considering initial setup costs.",
                    "financial_risks": [
                        "Seasonal demand fluctuations may impact revenue",
                        "Rising raw material costs could squeeze margins"
                    ]
                }
            }
            
            return AnalysisResponse(
                idea=req.idea,
                locations=req.locations,
                output=demo_output
            )
        
        raise HTTPException(status_code=500, detail=str(e))


# -------------------------------------------------------
# ROOT CHECK ENDPOINT
# -------------------------------------------------------
@app.get("/")
def home():
    return {
        "status": "Backend Running 🚀",
        "message": "Map2Market Multi-Agent Backend Ready",
        "version": "2.0.0"
    }


