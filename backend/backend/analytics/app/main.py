from fastapi import FastAPI
from pydantic import BaseModel, Field
from decimal import Decimal, ROUND_HALF_UP
app=FastAPI(title="InsureCore Analytics & Premium Service",version="1.0.0")
class PremiumRequest(BaseModel):
    product: str
    sum_insured: Decimal=Field(gt=0,le=Decimal("100000000"))
    age: int=Field(ge=18,le=85)
@app.get("/health")
def health(): return {"status":"ok","service":"insurecore-analytics"}
@app.post("/premium/estimate")
def estimate(data: PremiumRequest):
    category=data.product.lower()
    rate=Decimal("0.018") if "health" in category else Decimal("0.035") if "motor" in category else Decimal("0.012")
    factor=Decimal("1")+Decimal(max(0,data.age-30))*Decimal("0.012")
    amount=(data.sum_insured*rate*factor).quantize(Decimal("1"),rounding=ROUND_HALF_UP)
    return {"currency":"INR","estimated_annual_premium":str(amount),"rating_rule":"IC-RATING-1.0","disclaimer":"Indicative educational estimate only; not an insurance offer."}
@app.get("/analytics/claims")
def claims_summary():
    return {"sample_window":"seeded_demo_dataset","note":"Connect to the PostgreSQL reporting view for live aggregates.","indicators":["claim_volume","processing_time","anomaly_review"]}
