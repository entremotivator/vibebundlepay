"""
Bills management router
"""

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import Optional, List
from datetime import date

from ..database import get_db, csv_manager
from ..models.bill import (
    BillCreate, BillUpdate, BillResponse, BillListResponse,
    BillSearchParams, BillFilterParams, BillStats, BillAnalytics,
    BillBulkUpdate, BillBulkAction, BillBulkResponse,
    BillExportParams, BillExportResponse
)
from ..models.common import SuccessResponse, ErrorResponse, PaginatedResponse
from ..routers.auth import get_current_user_dependency
from ..services.bill_service import BillService

router = APIRouter()

# Initialize bill service
bill_service = BillService(csv_manager)

@router.get("/", response_model=PaginatedResponse)
async def get_bills(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Get all bills with pagination"""
    try:
        skip = (page - 1) * page_size
        bills = bill_service.get_all_bills(skip=skip, limit=page_size)
        total = bill_service.get_bills_count()
        
        return PaginatedResponse(
            data=bills,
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
            detail=f"Failed to retrieve bills: {str(e)}"
        )

@router.post("/", response_model=SuccessResponse)
async def create_bill(
    bill_data: BillCreate,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Create a new bill"""
    try:
        new_bill = bill_service.create_bill(bill_data.dict())
        if not new_bill:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to create bill"
            )
        
        return SuccessResponse(
            message="Bill created successfully",
            data=new_bill
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create bill: {str(e)}"
        )

@router.get("/{bill_id}", response_model=BillResponse)
async def get_bill(
    bill_id: int,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Get a specific bill by ID"""
    try:
        bill = bill_service.get_bill_by_id(bill_id)
        if not bill:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Bill not found"
            )
        
        return BillResponse(**bill)
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve bill: {str(e)}"
        )

@router.put("/{bill_id}", response_model=SuccessResponse)
async def update_bill(
    bill_id: int,
    bill_updates: BillUpdate,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Update a bill"""
    try:
        # Check if bill exists
        existing_bill = bill_service.get_bill_by_id(bill_id)
        if not existing_bill:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Bill not found"
            )
        
        # Update bill
        updates = {k: v for k, v in bill_updates.dict().items() if v is not None}
        success = bill_service.update_bill(bill_id, updates)
        
        if not success:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to update bill"
            )
        
        updated_bill = bill_service.get_bill_by_id(bill_id)
        return SuccessResponse(
            message="Bill updated successfully",
            data=updated_bill
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to update bill: {str(e)}"
        )

@router.delete("/{bill_id}", response_model=SuccessResponse)
async def delete_bill(
    bill_id: int,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Delete a bill"""
    try:
        # Check if bill exists
        existing_bill = bill_service.get_bill_by_id(bill_id)
        if not existing_bill:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Bill not found"
            )
        
        success = bill_service.delete_bill(bill_id)
        if not success:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to delete bill"
            )
        
        return SuccessResponse(message="Bill deleted successfully")
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to delete bill: {str(e)}"
        )

@router.get("/search/", response_model=PaginatedResponse)
async def search_bills(
    query: str = Query(..., min_length=1),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Search bills"""
    try:
        bills = bill_service.search_bills(query)
        
        # Apply pagination
        skip = (page - 1) * page_size
        paginated_bills = bills[skip:skip + page_size]
        total = len(bills)
        
        return PaginatedResponse(
            data=paginated_bills,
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
            detail=f"Search failed: {str(e)}"
        )

@router.post("/filter/", response_model=PaginatedResponse)
async def filter_bills(
    filters: BillFilterParams,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Filter bills by criteria"""
    try:
        bills = bill_service.filter_bills(filters.dict())
        
        # Apply pagination
        skip = (page - 1) * page_size
        paginated_bills = bills[skip:skip + page_size]
        total = len(bills)
        
        return PaginatedResponse(
            data=paginated_bills,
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
            detail=f"Filter failed: {str(e)}"
        )

@router.get("/stats/", response_model=BillStats)
async def get_bill_stats(
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Get bill statistics"""
    try:
        stats = bill_service.get_bill_stats()
        return BillStats(**stats)
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get statistics: {str(e)}"
        )

@router.post("/bulk/", response_model=BillBulkResponse)
async def bulk_update_bills(
    bulk_update: BillBulkUpdate,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Bulk update bills"""
    try:
        updates = {k: v for k, v in bulk_update.updates.dict().items() if v is not None}
        result = bill_service.bulk_update_bills(bulk_update.bill_ids, updates)
        
        return BillBulkResponse(
            success=len(result['failed_ids']) == 0,
            message=f"Updated {result['success_count']} of {result['total_requested']} bills",
            updated_count=result['success_count'],
            failed_ids=result['failed_ids']
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Bulk update failed: {str(e)}"
        )

@router.get("/export/", response_model=BillExportResponse)
async def export_bills(
    format: str = Query("csv", regex="^(csv|xlsx|pdf)$"),
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Export bills data"""
    try:
        # This would typically generate a file and return a download URL
        # For now, we'll return a placeholder response
        from datetime import datetime
        
        return BillExportResponse(
            file_url="/downloads/bills_export.csv",
            filename=f"bills_export_{datetime.now().strftime('%Y%m%d_%H%M%S')}.{format}",
            format=format,
            record_count=bill_service.get_bills_count(),
            generated_at=datetime.now()
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Export failed: {str(e)}"
        )

