from typing import Optional
from pydantic import BaseModel, UUID4

class ProductBase(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    stock: Optional[int] = 0

class ProductCreate(ProductBase):
    name: str
    price: float

class ProductUpdate(ProductBase):
    pass

class ProductInDBBase(ProductBase):
    id: UUID4
    created_by: UUID4

    class Config:
        from_attributes = True

class Product(ProductInDBBase):
    pass
