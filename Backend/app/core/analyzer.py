def analyze_workflow(parsed_data: dict) -> dict:
    """
    Converts parsed workflow data into numeric features
    for cost estimation and ML models.
    """

    job_count = parsed_data.get("job_count", 0)
    step_count = parsed_data.get("total_steps", 0)

    runner_summary = parsed_data.get("runner_summary", {})

    linux_jobs = runner_summary.get("linux", 0)
    windows_jobs = runner_summary.get("windows", 0)
    macos_jobs = runner_summary.get("macos", 0)

    # Define runner weights
    LINUX_WEIGHT = 1
    WINDOWS_WEIGHT = 2
    MACOS_WEIGHT = 5

    # Calculate complexity score
    complexity_score = (
        step_count * 1 +
        linux_jobs * LINUX_WEIGHT +
        windows_jobs * WINDOWS_WEIGHT +
        macos_jobs * MACOS_WEIGHT
    )

    return {
        "job_count": job_count,
        "step_count": step_count,
        "linux_jobs": linux_jobs,
        "windows_jobs": windows_jobs,
        "macos_jobs": macos_jobs,
        "complexity_score": complexity_score
    }
