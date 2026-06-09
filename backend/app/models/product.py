from sqlalchemy import Column, String, Float, Integer, ForeignKey
import uuid
from app.db.database import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, index=True, nullable=False)
    price = Column(Float, nullable=False)
    stock = Column(Integer, default=0)
    created_by = Column(String, ForeignKey("users.id"))
