from sqlalchemy.orm import Session
from app.models.task import Task
from app.schemas.task import TaskCreate, TaskUpdate
from pydantic import UUID4

def get_tasks(db: Session, owner_id: UUID4 = None, skip: int = 0, limit: int = 100):
    query = db.query(Task)
    if owner_id:
        query = query.filter(Task.owner_id == owner_id)
    return query.offset(skip).limit(limit).all()

def create_task(db: Session, obj_in: TaskCreate, owner_id: UUID4):
    db_obj = Task(
        title=obj_in.title,
        description=obj_in.description,
        status=obj_in.status,
        owner_id=owner_id
    )
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

def update_task(db: Session, db_obj: Task, obj_in: TaskUpdate):
    update_data = obj_in.dict(exclude_unset=True)
    for field in update_data:
        setattr(db_obj, field, update_data[field])
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

def delete_task(db: Session, id: str):
    obj = db.query(Task).filter(Task.id == id).first()
    if obj:
        db.delete(obj)
        db.commit()
    return obj
