def calculate_cost(analysis_data: dict) -> dict:
    """
    Calculates estimated GitHub Actions cost
    based on analyzed workflow data.
    """

    # Pricing per minute (USD)
    LINUX_RATE = 0.008
    WINDOWS_RATE = 0.016
    MACOS_RATE = 0.08

    linux_jobs = analysis_data.get("linux_jobs", 0)
    windows_jobs = analysis_data.get("windows_jobs", 0)
    macos_jobs = analysis_data.get("macos_jobs", 0)

    complexity_score = analysis_data.get("complexity_score", 0)

    # Assumption: 1 complexity point = 1 minute
    estimated_minutes = complexity_score

    # Distribute minutes equally across jobs
    total_jobs = linux_jobs + windows_jobs + macos_jobs
    minutes_per_job = estimated_minutes / total_jobs if total_jobs > 0 else 0

    linux_cost = linux_jobs * minutes_per_job * LINUX_RATE
    windows_cost = windows_jobs * minutes_per_job * WINDOWS_RATE
    macos_cost = macos_jobs * minutes_per_job * MACOS_RATE

    total_cost = linux_cost + windows_cost + macos_cost

    return {
        "estimated_minutes": round(estimated_minutes, 2),
        "cost_breakdown": {
            "linux": round(linux_cost, 4),
            "windows": round(windows_cost, 4),
            "macos": round(macos_cost, 4)
        },
        "total_cost_usd": round(total_cost, 4)
    }
