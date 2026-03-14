from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException, Query

from app.database import get_db
from app.models import AttendanceCreate, AttendanceResponse

router = APIRouter(prefix="/attendance", tags=["attendance"])


@router.post("", response_model=AttendanceResponse, status_code=201)
async def mark_attendance(record: AttendanceCreate):
    db = get_db()
    employee = await db.employees.find_one({"employee_id": record.employee_id})
    if not employee:
        raise HTTPException(status_code=404, detail=f"Employee '{record.employee_id}' not found")

    existing = await db.attendance.find_one({
        "employee_id": record.employee_id,
        "date": record.date,
    })
    if existing:
        await db.attendance.update_one(
            {"employee_id": record.employee_id, "date": record.date},
            {"$set": {"status": record.status.value, "created_at": datetime.now(timezone.utc)}},
        )
        updated = await db.attendance.find_one({
            "employee_id": record.employee_id,
            "date": record.date,
        })
        return AttendanceResponse(**updated)

    doc = {
        "employee_id": record.employee_id,
        "date": record.date,
        "status": record.status.value,
        "created_at": datetime.now(timezone.utc),
    }
    await db.attendance.insert_one(doc)
    return AttendanceResponse(**doc)


@router.get("/{employee_id}", response_model=list[AttendanceResponse])
async def get_attendance(
    employee_id: str,
    start_date: str | None = Query(None, pattern=r"^\d{4}-\d{2}-\d{2}$"),
    end_date: str | None = Query(None, pattern=r"^\d{4}-\d{2}-\d{2}$"),
):
    db = get_db()
    employee = await db.employees.find_one({"employee_id": employee_id})
    if not employee:
        raise HTTPException(status_code=404, detail=f"Employee '{employee_id}' not found")

    query: dict = {"employee_id": employee_id}
    if start_date or end_date:
        date_filter = {}
        if start_date:
            date_filter["$gte"] = start_date
        if end_date:
            date_filter["$lte"] = end_date
        query["date"] = date_filter

    records = []
    async for doc in db.attendance.find(query).sort("date", -1):
        records.append(AttendanceResponse(**doc))
    return records
