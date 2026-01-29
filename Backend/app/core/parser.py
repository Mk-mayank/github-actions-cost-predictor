import yaml

def detect_runner_type(runs_on: str) -> str:
    """
    Converts GitHub runner name into a normalized type
    """
    if runs_on is None:
        return "unknown"

    runs_on = runs_on.lower()

    if "ubuntu" in runs_on:
        return "linux"
    elif "windows" in runs_on:
        return "windows"
    elif "macos" in runs_on or "mac" in runs_on:
        return "macos"
    else:
        return "unknown"


def parse_workflow(yaml_content: str) -> dict:
    """
    Parses GitHub Actions workflow YAML content
    and extracts job, step, and runner information.
    """

    data = yaml.safe_load(yaml_content)
    jobs = data.get("jobs", {})

    job_count = 0
    total_steps = 0

    runner_summary = {
        "linux": 0,
        "windows": 0,
        "macos": 0,
        "unknown": 0
    }

    for job_name, job_details in jobs.items():
        job_count += 1

        runs_on = job_details.get("runs-on")
        runner_type = detect_runner_type(runs_on)
        runner_summary[runner_type] += 1

        steps = job_details.get("steps", [])
        total_steps += len(steps)

    return {
        "job_count": job_count,
        "total_steps": total_steps,
        "runner_summary": runner_summary
    }
