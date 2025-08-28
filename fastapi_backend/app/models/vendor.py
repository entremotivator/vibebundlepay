"""
Vendor data models
"""

from pydantic import BaseModel, Field, validator, EmailStr
from typing import Optional, List
from datetime import datetime, date
from .common import (
    BaseModelWithTimestamps,
    VendorStatus,
    VendorCategory,
    SearchParams,
    DateRangeFilter,
    AmountRangeFilter
)

# Vendor models
class VendorBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    category: VendorCategory
    email: EmailStr
    phone: Optional[str] = Field(None, max_length=20)
    address: Optional[str] = Field(None, max_length=500)
    website: Optional[str] = Field(None, max_length=255)
    status: VendorStatus = VendorStatus.ACTIVE
    payment_terms: str = Field(default="Net 30", max_length=50)
    tax_id: Optional[str] = Field(None, max_length=50)
    logo: Optional[str] = Field(None, max_length=500)
    
    @validator('website')
    def validate_website(cls, v):
        if v and not v.startswith(('http://', 'https://')):
            return f'https://{v}'
        return v

class VendorCreate(VendorBase):
    total_spent: float = Field(default=0.0, ge=0)
    rating: Optional[int] = Field(default=None, ge=1, le=5)

class VendorUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    category: Optional[VendorCategory] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = Field(None, max_length=20)
    address: Optional[str] = Field(None, max_length=500)
    website: Optional[str] = Field(None, max_length=255)
    status: Optional[VendorStatus] = None
    payment_terms: Optional[str] = Field(None, max_length=50)
    tax_id: Optional[str] = Field(None, max_length=50)
    logo: Optional[str] = Field(None, max_length=500)
    total_spent: Optional[float] = Field(None, ge=0)
    rating: Optional[int] = Field(None, ge=1, le=5)
    
    @validator('website')
    def validate_website(cls, v):
        if v and not v.startswith(('http://', 'https://')):
            return f'https://{v}'
        return v

class Vendor(BaseModelWithTimestamps, VendorBase):
    total_spent: float = Field(default=0.0, ge=0)
    last_payment: Optional[date] = None
    rating: Optional[int] = Field(default=None, ge=1, le=5)
    
    class Config:
        from_attributes = True

class VendorResponse(Vendor):
    pass

class VendorListResponse(BaseModel):
    vendors: List[Vendor]
    total: int
    page: int
    page_size: int

# Vendor search and filter models
class VendorSearchParams(SearchParams):
    name: Optional[str] = None
    category: Optional[VendorCategory] = None
    status: Optional[VendorStatus] = None
    email: Optional[str] = None
    payment_terms: Optional[str] = None
    rating: Optional[int] = Field(None, ge=1, le=5)
    spending_range: Optional[AmountRangeFilter] = None

class VendorFilterParams(BaseModel):
    category: Optional[List[VendorCategory]] = None
    status: Optional[List[VendorStatus]] = None
    payment_terms: Optional[List[str]] = None
    rating: Optional[List[int]] = None
    spending_range: Optional[AmountRangeFilter] = None
    active_only: bool = False

# Vendor analytics models
class VendorStats(BaseModel):
    total_vendors: int
    active_vendors: int
    inactive_vendors: int
    suspended_vendors: int
    total_spending: float
    average_spending: float
    vendors_by_category: dict
    vendors_by_rating: dict
    top_vendors: List[dict]

class VendorPerformance(BaseModel):
    vendor_id: int
    vendor_name: str
    total_spent: float
    payment_count: int
    average_payment: float
    last_payment_date: Optional[date] = None
    payment_frequency: Optional[float] = None  # payments per month
    rating: Optional[int] = None
    on_time_payments: int
    late_payments: int
    payment_reliability: float  # percentage

class VendorAnalytics(BaseModel):
    stats: VendorStats
    performance: List[VendorPerformance]
    spending_trends: dict
    category_analysis: dict
    payment_terms_distribution: dict

# Vendor relationship models
class VendorContact(BaseModel):
    id: Optional[int] = None
    vendor_id: int
    name: str = Field(..., min_length=1, max_length=255)
    title: Optional[str] = Field(None, max_length=100)
    email: Optional[EmailStr] = None
    phone: Optional[str] = Field(None, max_length=20)
    is_primary: bool = False

class VendorDocument(BaseModel):
    id: Optional[int] = None
    vendor_id: int
    document_type: str = Field(..., max_length=50)  # contract, invoice, tax_form, etc.
    filename: str
    file_path: str
    upload_date: datetime
    uploaded_by: str

class VendorNote(BaseModel):
    id: Optional[int] = None
    vendor_id: int
    note: str = Field(..., max_length=1000)
    created_by: str
    created_at: datetime
    is_important: bool = False

# Extended vendor model with relationships
class VendorDetailed(Vendor):
    contacts: List[VendorContact] = []
    documents: List[VendorDocument] = []
    notes: List[VendorNote] = []
    recent_payments: List[dict] = []
    recent_bills: List[dict] = []

# Bulk operations
class VendorBulkUpdate(BaseModel):
    vendor_ids: List[int]
    updates: VendorUpdate

class VendorBulkAction(BaseModel):
    vendor_ids: List[int]
    action: str  # activate, deactivate, suspend, etc.
    notes: Optional[str] = None

class VendorBulkResponse(BaseModel):
    success: bool
    message: str
    updated_count: int
    failed_ids: List[int] = []
    errors: List[str] = []

# Export models
class VendorExportParams(BaseModel):
    format: str = Field(default="csv", pattern="^(csv|xlsx|pdf)$")
    filters: Optional[VendorFilterParams] = None
    include_fields: Optional[List[str]] = None
    include_contacts: bool = False
    include_performance: bool = False

class VendorExportResponse(BaseModel):
    file_url: str
    filename: str
    format: str
    record_count: int
    generated_at: datetime

