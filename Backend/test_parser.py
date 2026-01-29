from app.core.parser import parse_workflow
from app.core.analyzer import analyze_workflow
from app.core.calculator import calculate_cost
import json
import os

with open("sample_workflow.yml", "r") as file:
    yaml_content = file.read()

parsed = parse_workflow(yaml_content)
analysis = analyze_workflow(parsed)
cost = calculate_cost(analysis)

os.makedirs("app/output", exist_ok=True)

with open("app/output/01_parsed_output.txt", "w") as f:
    f.write(json.dumps(parsed, indent=4))

with open("app/output/02_weighted_output.txt", "w") as f:
    f.write(json.dumps(analysis, indent=4))

with open("app/output/03_cost_output.txt", "w") as f:
    f.write(json.dumps(cost, indent=4))

print("All outputs generated successfully")
