from sqlalchemy.orm import Session
from app.models.product import Product
from app.schemas.product import ProductCreate, ProductUpdate
from pydantic import UUID4

def get_products(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Product).offset(skip).limit(limit).all()

def create_product(db: Session, obj_in: ProductCreate, created_by: UUID4):
    db_obj = Product(
        name=obj_in.name,
        price=obj_in.price,
        stock=obj_in.stock,
        created_by=created_by
    )
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

def update_product(db: Session, db_obj: Product, obj_in: ProductUpdate):
    update_data = obj_in.dict(exclude_unset=True)
    for field in update_data:
        setattr(db_obj, field, update_data[field])
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

def delete_product(db: Session, id: str):
    obj = db.query(Product).filter(Product.id == id).first()
    if obj:
        db.delete(obj)
        db.commit()
    return obj
