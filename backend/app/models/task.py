from sqlalchemy import Column, String, ForeignKey
import uuid
from app.db.database import Base

class Task(Base):
    __tablename__ = "tasks"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, index=True, nullable=False)
    description = Column(String)
    status = Column(String, default="pending") # "pending", "completed"
    owner_id = Column(String, ForeignKey("users.id"))
