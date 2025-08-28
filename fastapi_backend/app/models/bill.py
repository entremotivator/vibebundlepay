"""
Bill data models
"""

from pydantic import BaseModel, Field, validator
from typing import Optional, List
from datetime import datetime, date
from .common import (
    BaseModelWithTimestamps, 
    BillStatus, 
    ExpenseCategory,
    SearchParams,
    DateRangeFilter,
    AmountRangeFilter
)

# Bill models
class BillBase(BaseModel):
    vendor: str = Field(..., min_length=1, max_length=255)
    vendor_id: Optional[int] = None
    amount: float = Field(..., gt=0)
    due_date: date
    status: BillStatus = BillStatus.PENDING
    invoice_number: str = Field(..., min_length=1, max_length=100)
    category: ExpenseCategory
    description: Optional[str] = Field(None, max_length=1000)
    approved_by: Optional[str] = Field(None, max_length=255)
    paid_date: Optional[date] = None
    
    @validator('paid_date')
    def paid_date_validation(cls, v, values):
        if v and values.get('status') not in [BillStatus.COMPLETED]:
            raise ValueError('paid_date can only be set when status is completed')
        return v

class BillCreate(BillBase):
    upload_date: Optional[date] = None
    
    @validator('upload_date', pre=True, always=True)
    def set_upload_date(cls, v):
        return v or date.today()

class BillUpdate(BaseModel):
    vendor: Optional[str] = Field(None, min_length=1, max_length=255)
    vendor_id: Optional[int] = None
    amount: Optional[float] = Field(None, gt=0)
    due_date: Optional[date] = None
    status: Optional[BillStatus] = None
    invoice_number: Optional[str] = Field(None, min_length=1, max_length=100)
    category: Optional[ExpenseCategory] = None
    description: Optional[str] = Field(None, max_length=1000)
    approved_by: Optional[str] = Field(None, max_length=255)
    paid_date: Optional[date] = None

class Bill(BaseModelWithTimestamps, BillBase):
    upload_date: date
    
    class Config:
        from_attributes = True

class BillResponse(Bill):
    pass

class BillListResponse(BaseModel):
    bills: List[Bill]
    total: int
    page: int
    page_size: int

# Bill search and filter models
class BillSearchParams(SearchParams):
    vendor: Optional[str] = None
    status: Optional[BillStatus] = None
    category: Optional[ExpenseCategory] = None
    approved_by: Optional[str] = None
    date_range: Optional[DateRangeFilter] = None
    amount_range: Optional[AmountRangeFilter] = None
    overdue_only: bool = False

class BillFilterParams(BaseModel):
    status: Optional[List[BillStatus]] = None
    category: Optional[List[ExpenseCategory]] = None
    vendor_ids: Optional[List[int]] = None
    date_range: Optional[DateRangeFilter] = None
    amount_range: Optional[AmountRangeFilter] = None
    approved_by: Optional[List[str]] = None
    overdue_only: bool = False

# Bill analytics models
class BillStats(BaseModel):
    total_bills: int
    total_amount: float
    average_amount: float
    pending_bills: int
    approved_bills: int
    completed_bills: int
    overdue_bills: int
    bills_by_status: dict
    bills_by_category: dict
    monthly_trend: dict

class BillAnalytics(BaseModel):
    stats: BillStats
    top_vendors: List[dict]
    spending_by_category: dict
    monthly_spending: dict
    approval_time_avg: Optional[float] = None

# Bulk operations
class BillBulkUpdate(BaseModel):
    bill_ids: List[int]
    updates: BillUpdate

class BillBulkAction(BaseModel):
    bill_ids: List[int]
    action: str  # approve, reject, complete, etc.
    approved_by: Optional[str] = None
    notes: Optional[str] = None

class BillBulkResponse(BaseModel):
    success: bool
    message: str
    updated_count: int
    failed_ids: List[int] = []
    errors: List[str] = []

# Export models
class BillExportParams(BaseModel):
    format: str = Field(default="csv", pattern="^(csv|xlsx|pdf)$")
    filters: Optional[BillFilterParams] = None
    include_fields: Optional[List[str]] = None
    date_range: Optional[DateRangeFilter] = None

class BillExportResponse(BaseModel):
    file_url: str
    filename: str
    format: str
    record_count: int
    generated_at: datetime

