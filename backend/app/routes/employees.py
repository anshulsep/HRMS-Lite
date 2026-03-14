from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException

from app.database import get_db
from app.models import EmployeeCreate, EmployeeResponse

router = APIRouter(prefix="/employees", tags=["employees"])


@router.post("", response_model=EmployeeResponse, status_code=201)
async def create_employee(employee: EmployeeCreate):
    db = get_db()
    existing = await db.employees.find_one({"employee_id": employee.employee_id})
    if existing:
        raise HTTPException(status_code=409, detail=f"Employee ID '{employee.employee_id}' already exists")

    existing_email = await db.employees.find_one({"email": employee.email})
    if existing_email:
        raise HTTPException(status_code=409, detail=f"Email '{employee.email}' is already registered")

    doc = {
        **employee.model_dump(),
        "created_at": datetime.now(timezone.utc),
    }
    await db.employees.insert_one(doc)
    return EmployeeResponse(**doc)


@router.get("", response_model=list[EmployeeResponse])
async def list_employees():
    db = get_db()
    employees = []
    async for doc in db.employees.find().sort("created_at", -1):
        employees.append(EmployeeResponse(**doc))
    return employees


@router.delete("/{employee_id}", status_code=200)
async def delete_employee(employee_id: str):
    db = get_db()
    result = await db.employees.delete_one({"employee_id": employee_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail=f"Employee '{employee_id}' not found")
    await db.attendance.delete_many({"employee_id": employee_id})
    return {"message": f"Employee '{employee_id}' and related attendance records deleted"}
