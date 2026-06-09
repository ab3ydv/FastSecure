from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import UUID4

from app import crud, models, schemas
from app.api import dependencies

router = APIRouter()

@router.get("/", response_model=List[schemas.Product])
def read_products(
    db: Session = Depends(dependencies.get_db),
    skip: int = 0,
    limit: int = 100,
) -> Any:
    return crud.crud_product.get_products(db, skip=skip, limit=limit)

@router.post("/", response_model=schemas.Product)
def create_product(
    *,
    db: Session = Depends(dependencies.get_db),
    product_in: schemas.ProductCreate,
    current_admin: models.User = Depends(dependencies.get_current_active_admin),
) -> Any:
    return crud.crud_product.create_product(db=db, obj_in=product_in, created_by=current_admin.id)

@router.put("/{id}", response_model=schemas.Product)
def update_product(
    *,
    db: Session = Depends(dependencies.get_db),
    id: UUID4,
    product_in: schemas.ProductUpdate,
    current_admin: models.User = Depends(dependencies.get_current_active_admin),
) -> Any:
    product = db.query(models.Product).get(id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return crud.crud_product.update_product(db=db, db_obj=product, obj_in=product_in)

@router.delete("/{id}", response_model=schemas.Product)
def delete_product(
    *,
    db: Session = Depends(dependencies.get_db),
    id: UUID4,
    current_admin: models.User = Depends(dependencies.get_current_active_admin),
) -> Any:
    product = db.query(models.Product).get(id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return crud.crud_product.delete_product(db=db, id=id)
