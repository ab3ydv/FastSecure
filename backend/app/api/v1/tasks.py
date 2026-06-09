from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import UUID4

from app import crud, models, schemas
from app.api import dependencies

router = APIRouter()

@router.get("/", response_model=List[schemas.Task])
def read_tasks(
    db: Session = Depends(dependencies.get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: models.User = Depends(dependencies.get_current_user),
) -> Any:
    if current_user.role == "admin":
        tasks = crud.crud_task.get_tasks(db, skip=skip, limit=limit)
    else:
        tasks = crud.crud_task.get_tasks(db, owner_id=current_user.id, skip=skip, limit=limit)
    return tasks

@router.post("/", response_model=schemas.Task)
def create_task(
    *,
    db: Session = Depends(dependencies.get_db),
    task_in: schemas.TaskCreate,
    current_user: models.User = Depends(dependencies.get_current_user),
) -> Any:
    return crud.crud_task.create_task(db=db, obj_in=task_in, owner_id=current_user.id)

@router.put("/{id}", response_model=schemas.Task)
def update_task(
    *,
    db: Session = Depends(dependencies.get_db),
    id: UUID4,
    task_in: schemas.TaskUpdate,
    current_user: models.User = Depends(dependencies.get_current_user),
) -> Any:
    task = db.query(models.Task).get(id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if current_user.role != "admin" and task.owner_id != current_user.id:
        raise HTTPException(status_code=400, detail="Not enough privileges")
    return crud.crud_task.update_task(db=db, db_obj=task, obj_in=task_in)

@router.delete("/{id}", response_model=schemas.Task)
def delete_task(
    *,
    db: Session = Depends(dependencies.get_db),
    id: UUID4,
    current_user: models.User = Depends(dependencies.get_current_user),
) -> Any:
    task = db.query(models.Task).get(id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if current_user.role != "admin" and task.owner_id != current_user.id:
        raise HTTPException(status_code=400, detail="Not enough privileges")
    return crud.crud_task.delete_task(db=db, id=id)
