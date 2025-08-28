"""
Common models, enums, and base classes
"""

from pydantic import BaseModel, Field, validator
from typing import Optional, List, Dict, Any
from datetime import datetime, date
from enum import Enum

# Response models
class SuccessResponse(BaseModel):
    success: bool = True
    message: str
    data: Optional[Dict[str, Any]] = None

class ErrorResponse(BaseModel):
    success: bool = False
    message: str
    error_code: Optional[str] = None
    details: Optional[Dict[str, Any]] = None

class PaginationResponse(BaseModel):
    page: int
    page_size: int
    total_items: int
    total_pages: int
    has_next: bool
    has_previous: bool

class PaginatedResponse(BaseModel):
    success: bool = True
    data: List[Dict[str, Any]]
    pagination: PaginationResponse

# Base model with common fields
class BaseModelWithTimestamps(BaseModel):
    id: Optional[int] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True
        json_encoders = {
            datetime: lambda v: v.isoformat() if v else None,
            date: lambda v: v.isoformat() if v else None
        }

# Enums
class BillStatus(str, Enum):
    PENDING = "pending"
    APPROVED = "approved"
    PROCESSING = "processing"
    COMPLETED = "completed"
    REJECTED = "rejected"
    SCHEDULED = "scheduled"

class PaymentType(str, Enum):
    INCOMING = "incoming"
    OUTGOING = "outgoing"

class PaymentStatus(str, Enum):
    COMPLETED = "completed"
    PROCESSING = "processing"
    SCHEDULED = "scheduled"
    FAILED = "failed"
    CANCELLED = "cancelled"

class PaymentMethod(str, Enum):
    ACH = "ACH"
    CREDIT_CARD = "Credit Card"
    WIRE_TRANSFER = "Wire Transfer"
    CHECK = "Check"
    CASH = "Cash"

class VendorStatus(str, Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    SUSPENDED = "suspended"

class UserRole(str, Enum):
    SUPER_ADMIN = "Super Admin"
    ADMIN = "Admin"
    MANAGER = "Manager"
    USER = "User"
    VIEWER = "Viewer"

class UserStatus(str, Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    SUSPENDED = "suspended"

# Category enums
class ExpenseCategory(str, Enum):
    SOFTWARE_SUBSCRIPTIONS = "Software & Subscriptions"
    INFRASTRUCTURE = "Infrastructure"
    OFFICE_SUPPLIES = "Office Supplies"
    MARKETING = "Marketing"
    TRAVEL = "Travel"
    PROFESSIONAL_SERVICES = "Professional Services"
    UTILITIES = "Utilities"
    RENT = "Rent"
    OTHER = "Other"

class VendorCategory(str, Enum):
    SOFTWARE_SUBSCRIPTIONS = "Software & Subscriptions"
    INFRASTRUCTURE = "Infrastructure"
    OFFICE_SUPPLIES = "Office Supplies"
    MARKETING = "Marketing"
    PROFESSIONAL_SERVICES = "Professional Services"
    FINANCIAL_SERVICES = "Financial Services"
    UTILITIES = "Utilities"
    REAL_ESTATE = "Real Estate"
    OTHER = "Other"

# Search and filter models
class SearchParams(BaseModel):
    query: Optional[str] = None
    page: int = Field(default=1, ge=1)
    page_size: int = Field(default=20, ge=1, le=100)
    sort_by: Optional[str] = None
    sort_order: Optional[str] = Field(default="asc", pattern="^(asc|desc)$")

class DateRangeFilter(BaseModel):
    start_date: Optional[date] = None
    end_date: Optional[date] = None

class AmountRangeFilter(BaseModel):
    min_amount: Optional[float] = Field(default=None, ge=0)
    max_amount: Optional[float] = Field(default=None, ge=0)
    
    @validator('max_amount')
    def max_amount_must_be_greater_than_min(cls, v, values):
        if v is not None and values.get('min_amount') is not None:
            if v < values['min_amount']:
                raise ValueError('max_amount must be greater than or equal to min_amount')
        return v

# File upload models
class FileUpload(BaseModel):
    filename: str
    content_type: str
    size: int
    url: Optional[str] = None

class FileResponse(BaseModel):
    id: str
    filename: str
    content_type: str
    size: int
    upload_date: datetime
    url: str

# Webhook models
class WebhookEvent(BaseModel):
    event_type: str
    data: Dict[str, Any]
    timestamp: datetime
    source: str

class WebhookConfig(BaseModel):
    id: Optional[int] = None
    name: str
    url: str
    events: List[str]
    active: bool = True
    secret: Optional[str] = None
    headers: Optional[Dict[str, str]] = None
    timeout: int = Field(default=30, ge=1, le=300)
    retry_attempts: int = Field(default=3, ge=0, le=10)

# Analytics models
class MetricValue(BaseModel):
    value: float
    change: Optional[float] = None
    change_type: Optional[str] = None
    period: str
    last_updated: datetime

class ChartData(BaseModel):
    labels: List[str]
    datasets: List[Dict[str, Any]]
    chart_type: str

class AnalyticsResponse(BaseModel):
    metrics: Dict[str, MetricValue]
    charts: Dict[str, ChartData]
    summary: Dict[str, Any]

# Sync models
class SyncStatus(BaseModel):
    table_name: str
    last_sync: Optional[datetime] = None
    status: str
    records_synced: int = 0
    errors: List[str] = []

class SyncResponse(BaseModel):
    success: bool
    message: str
    sync_status: List[SyncStatus]
    total_records: int
    sync_time: datetime

