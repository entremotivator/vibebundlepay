"""
Vendors management router
"""

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session

from ..database import get_db, csv_manager
from ..models.vendor import VendorCreate, VendorUpdate, VendorResponse
from ..models.common import SuccessResponse, PaginatedResponse
from ..routers.auth import get_current_user_dependency

router = APIRouter()

@router.get("/", response_model=PaginatedResponse)
async def get_vendors(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Get all vendors with pagination"""
    try:
        skip = (page - 1) * page_size
        vendors = csv_manager.load_csv("vendors").iloc[skip:skip + page_size].to_dict('records')
        total = len(csv_manager.load_csv("vendors"))
        
        return PaginatedResponse(
            data=vendors,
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
            detail=f"Failed to retrieve vendors: {str(e)}"
        )

@router.post("/", response_model=SuccessResponse)
async def create_vendor(
    vendor_data: VendorCreate,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Create a new vendor"""
    try:
        success = csv_manager.add_record("vendors", vendor_data.dict())
        if not success:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to create vendor"
            )
        
        return SuccessResponse(message="Vendor created successfully")
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create vendor: {str(e)}"
        )

