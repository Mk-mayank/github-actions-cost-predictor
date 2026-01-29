from pydantic import BaseModel

class PredictRequest(BaseModel):
    workflow_yaml: str


class CostBreakdown(BaseModel):
    linux: float
    windows: float
    macos: float


class PredictResponse(BaseModel):
    estimated_minutes: float
    cost_breakdown: CostBreakdown
    total_cost_usd: float
