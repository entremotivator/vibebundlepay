"""
Users management router
"""

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session

from ..database import get_db, csv_manager
from ..models.user import UserCreate, UserUpdate, UserResponse
from ..models.common import SuccessResponse, PaginatedResponse
from ..routers.auth import get_current_user_dependency
from ..services.user_service import UserService

router = APIRouter()
user_service = UserService(csv_manager)

@router.get("/", response_model=PaginatedResponse)
async def get_users(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Get all users with pagination"""
    try:
        skip = (page - 1) * page_size
        users = user_service.get_all_users(skip=skip, limit=page_size)
        total = len(csv_manager.load_csv("admin-users"))
        
        return PaginatedResponse(
            data=users,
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
            detail=f"Failed to retrieve users: {str(e)}"
        )

