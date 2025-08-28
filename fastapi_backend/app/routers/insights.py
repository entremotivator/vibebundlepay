"""
Insights and analytics router
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ..database import get_db, csv_manager
from ..models.common import SuccessResponse
from ..routers.auth import get_current_user_dependency

router = APIRouter()

@router.get("/dashboard")
async def get_dashboard_metrics(
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Get dashboard metrics"""
    try:
        # Load data from CSV files
        bills_df = csv_manager.load_csv("bills")
        payments_df = csv_manager.load_csv("payments")
        vendors_df = csv_manager.load_csv("vendors")
        
        metrics = {
            "total_bills": len(bills_df),
            "total_payments": len(payments_df),
            "active_vendors": len(vendors_df[vendors_df['status'] == 'active']) if not vendors_df.empty else 0,
            "total_amount": float(bills_df['amount'].sum()) if not bills_df.empty else 0.0
        }
        
        return {"success": True, "data": metrics}
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get dashboard metrics: {str(e)}"
        )

