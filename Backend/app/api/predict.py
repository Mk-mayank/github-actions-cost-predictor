from fastapi import APIRouter, UploadFile, File, HTTPException

from app.core.parser import parse_workflow
from app.core.analyzer import analyze_workflow
from app.core.calculator import calculate_cost

router = APIRouter()

@router.post("/predict")
def predict_cost_from_text(workflow_yaml: dict):
    try:
        parsed = parse_workflow(workflow_yaml["workflow_yaml"])
        analysis = analyze_workflow(parsed)
        cost = calculate_cost(analysis)
        return cost
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/predict/file")
async def predict_cost_from_file(file: UploadFile = File(...)):
    try:
        # 1️⃣ Check file type
        if not file.filename.endswith((".yml", ".yaml")):
            raise HTTPException(status_code=400, detail="Only YAML files are allowed")

        # 2️⃣ Read file content
        content = await file.read()
        workflow_yaml = content.decode("utf-8")

        # 3️⃣ Run existing pipeline
        parsed = parse_workflow(workflow_yaml)
        analysis = analyze_workflow(parsed)
        cost = calculate_cost(analysis)

        return cost

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
