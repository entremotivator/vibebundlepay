"""
Payments management router
"""

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import Optional, List

from ..database import get_db, csv_manager
from ..models.payment import PaymentCreate, PaymentUpdate, PaymentResponse
from ..models.common import SuccessResponse, PaginatedResponse
from ..routers.auth import get_current_user_dependency
from ..services.payment_service import PaymentService

router = APIRouter()

# Initialize payment service
payment_service = PaymentService(csv_manager)

@router.get("/", response_model=PaginatedResponse)
async def get_payments(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Get all payments with pagination"""
    try:
        skip = (page - 1) * page_size
        payments = payment_service.get_all_payments(skip=skip, limit=page_size)
        total = payment_service.get_payments_count()
        
        return PaginatedResponse(
            data=payments,
            pagination={
                "page": page,
                "page_size": page_size,
                "total_items": total,
                "total_pages": (total + page_size - 1) // page_size,
                "has_next": skip + page_size < total,
                "has_previous": page > 1
            }
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve payments: {str(e)}"
        )

@router.post("/", response_model=SuccessResponse)
async def create_payment(
    payment_data: PaymentCreate,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Create a new payment"""
    try:
        new_payment = payment_service.create_payment(payment_data.dict())
        if not new_payment:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to create payment"
            )
        
        return SuccessResponse(
            message="Payment created successfully",
            data=new_payment
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create payment: {str(e)}"
        )

@router.get("/{payment_id}", response_model=PaymentResponse)
async def get_payment(
    payment_id: int,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Get a specific payment by ID"""
    try:
        payment = payment_service.get_payment_by_id(payment_id)
        if not payment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Payment not found"
            )
        
        return PaymentResponse(**payment)
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve payment: {str(e)}"
        )

@router.put("/{payment_id}", response_model=SuccessResponse)
async def update_payment(
    payment_id: int,
    payment_updates: PaymentUpdate,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Update a payment"""
    try:
        existing_payment = payment_service.get_payment_by_id(payment_id)
        if not existing_payment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Payment not found"
            )
        
        updates = {k: v for k, v in payment_updates.dict().items() if v is not None}
        success = payment_service.update_payment(payment_id, updates)
        
        if not success:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to update payment"
            )
        
        updated_payment = payment_service.get_payment_by_id(payment_id)
        return SuccessResponse(
            message="Payment updated successfully",
            data=updated_payment
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to update payment: {str(e)}"
        )

@router.delete("/{payment_id}", response_model=SuccessResponse)
async def delete_payment(
    payment_id: int,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Delete a payment"""
    try:
        existing_payment = payment_service.get_payment_by_id(payment_id)
        if not existing_payment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Payment not found"
            )
        
        success = payment_service.delete_payment(payment_id)
        if not success:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to delete payment"
            )
        
        return SuccessResponse(message="Payment deleted successfully")
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to delete payment: {str(e)}"
        )

