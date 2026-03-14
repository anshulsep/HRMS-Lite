from datetime import datetime, timezone

from fastapi import APIRouter

from app.database import get_db
from app.models import DashboardResponse

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("", response_model=DashboardResponse)
async def get_dashboard():
    db = get_db()
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    total_employees = await db.employees.count_documents({})
    present_today = await db.attendance.count_documents({"date": today, "status": "Present"})
    absent_today = await db.attendance.count_documents({"date": today, "status": "Absent"})

    return DashboardResponse(
        total_employees=total_employees,
        present_today=present_today,
        absent_today=absent_today,
    )
