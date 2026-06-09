from typing import Optional
from pydantic import BaseModel, UUID4

class TaskBase(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = "pending"

class TaskCreate(TaskBase):
    title: str

class TaskUpdate(TaskBase):
    pass

class TaskInDBBase(TaskBase):
    id: UUID4
    owner_id: UUID4

    class Config:
        from_attributes = True

class Task(TaskInDBBase):
    pass
