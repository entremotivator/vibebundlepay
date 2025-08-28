"""
Payment data models
"""

from pydantic import BaseModel, Field, validator
from typing import Optional, List
from datetime import datetime, date
from .common import (
    BaseModelWithTimestamps,
    PaymentType,
    PaymentStatus,
    PaymentMethod,
    ExpenseCategory,
    SearchParams,
    DateRangeFilter,
    AmountRangeFilter
)

# Payment models
class PaymentBase(BaseModel):
    type: PaymentType
    vendor: str = Field(..., min_length=1, max_length=255)
    vendor_id: Optional[int] = None
    amount: float = Field(..., gt=0)
    date: date
    status: PaymentStatus = PaymentStatus.PROCESSING
    method: PaymentMethod
    reference: str = Field(..., min_length=1, max_length=100)
    category: ExpenseCategory
    description: Optional[str] = Field(None, max_length=1000)
    approved_by: Optional[str] = Field(None, max_length=255)

class PaymentCreate(PaymentBase):
    pass

class PaymentUpdate(BaseModel):
    type: Optional[PaymentType] = None
    vendor: Optional[str] = Field(None, min_length=1, max_length=255)
    vendor_id: Optional[int] = None
    amount: Optional[float] = Field(None, gt=0)
    date: Optional[date] = None
    status: Optional[PaymentStatus] = None
    method: Optional[PaymentMethod] = None
    reference: Optional[str] = Field(None, min_length=1, max_length=100)
    category: Optional[ExpenseCategory] = None
    description: Optional[str] = Field(None, max_length=1000)
    approved_by: Optional[str] = Field(None, max_length=255)

class Payment(BaseModelWithTimestamps, PaymentBase):
    class Config:
        from_attributes = True

class PaymentResponse(Payment):
    pass

class PaymentListResponse(BaseModel):
    payments: List[Payment]
    total: int
    page: int
    page_size: int

# Payment search and filter models
class PaymentSearchParams(SearchParams):
    vendor: Optional[str] = None
    type: Optional[PaymentType] = None
    status: Optional[PaymentStatus] = None
    method: Optional[PaymentMethod] = None
    category: Optional[ExpenseCategory] = None
    reference: Optional[str] = None
    approved_by: Optional[str] = None
    date_range: Optional[DateRangeFilter] = None
    amount_range: Optional[AmountRangeFilter] = None

class PaymentFilterParams(BaseModel):
    type: Optional[List[PaymentType]] = None
    status: Optional[List[PaymentStatus]] = None
    method: Optional[List[PaymentMethod]] = None
    category: Optional[List[ExpenseCategory]] = None
    vendor_ids: Optional[List[int]] = None
    date_range: Optional[DateRangeFilter] = None
    amount_range: Optional[AmountRangeFilter] = None
    approved_by: Optional[List[str]] = None

# Payment analytics models
class PaymentStats(BaseModel):
    total_payments: int
    total_amount: float
    average_amount: float
    incoming_total: float
    outgoing_total: float
    net_cash_flow: float
    completed_payments: int
    pending_payments: int
    failed_payments: int
    payments_by_status: dict
    payments_by_method: dict
    payments_by_category: dict
    monthly_trend: dict

class CashFlowAnalysis(BaseModel):
    period: str
    incoming: float
    outgoing: float
    net_flow: float
    running_balance: float

class PaymentAnalytics(BaseModel):
    stats: PaymentStats
    cash_flow: List[CashFlowAnalysis]
    top_vendors: List[dict]
    payment_trends: dict
    method_distribution: dict

# Bulk operations
class PaymentBulkUpdate(BaseModel):
    payment_ids: List[int]
    updates: PaymentUpdate

class PaymentBulkAction(BaseModel):
    payment_ids: List[int]
    action: str  # approve, complete, cancel, etc.
    approved_by: Optional[str] = None
    notes: Optional[str] = None

class PaymentBulkResponse(BaseModel):
    success: bool
    message: str
    updated_count: int
    failed_ids: List[int] = []
    errors: List[str] = []

# Export models
class PaymentExportParams(BaseModel):
    format: str = Field(default="csv", pattern="^(csv|xlsx|pdf)$")
    filters: Optional[PaymentFilterParams] = None
    include_fields: Optional[List[str]] = None
    date_range: Optional[DateRangeFilter] = None

class PaymentExportResponse(BaseModel):
    file_url: str
    filename: str
    format: str
    record_count: int
    generated_at: datetime

# Reconciliation models
class PaymentReconciliation(BaseModel):
    payment_id: int
    bill_id: Optional[int] = None
    reconciled: bool = False
    reconciled_date: Optional[date] = None
    reconciled_by: Optional[str] = None
    notes: Optional[str] = None

class ReconciliationReport(BaseModel):
    total_payments: int
    reconciled_payments: int
    unreconciled_payments: int
    reconciliation_rate: float
    unreconciled_amount: float
    last_reconciliation: Optional[datetime] = None

