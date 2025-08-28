"""
User data models
"""

from pydantic import BaseModel, Field, validator, EmailStr
from typing import Optional, List, Dict
from datetime import datetime
from .common import (
    BaseModelWithTimestamps,
    UserRole,
    UserStatus,
    SearchParams
)

# User models
class UserBase(BaseModel):
    first_name: str = Field(..., min_length=1, max_length=100)
    last_name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    role: UserRole = UserRole.USER
    department: Optional[str] = Field(None, max_length=100)
    phone: Optional[str] = Field(None, max_length=20)
    status: UserStatus = UserStatus.ACTIVE

class UserCreate(UserBase):
    password: str = Field(..., min_length=8, max_length=128)
    permissions: Optional[List[str]] = []
    
    @validator('password')
    def validate_password(cls, v):
        if len(v) < 8:
            raise ValueError('Password must be at least 8 characters long')
        if not any(c.isupper() for c in v):
            raise ValueError('Password must contain at least one uppercase letter')
        if not any(c.islower() for c in v):
            raise ValueError('Password must contain at least one lowercase letter')
        if not any(c.isdigit() for c in v):
            raise ValueError('Password must contain at least one digit')
        return v

class UserUpdate(BaseModel):
    first_name: Optional[str] = Field(None, min_length=1, max_length=100)
    last_name: Optional[str] = Field(None, min_length=1, max_length=100)
    email: Optional[EmailStr] = None
    role: Optional[UserRole] = None
    department: Optional[str] = Field(None, max_length=100)
    phone: Optional[str] = Field(None, max_length=20)
    status: Optional[UserStatus] = None
    permissions: Optional[List[str]] = None

class UserPasswordUpdate(BaseModel):
    current_password: str
    new_password: str = Field(..., min_length=8, max_length=128)
    
    @validator('new_password')
    def validate_password(cls, v):
        if len(v) < 8:
            raise ValueError('Password must be at least 8 characters long')
        if not any(c.isupper() for c in v):
            raise ValueError('Password must contain at least one uppercase letter')
        if not any(c.islower() for c in v):
            raise ValueError('Password must contain at least one lowercase letter')
        if not any(c.isdigit() for c in v):
            raise ValueError('Password must contain at least one digit')
        return v

class User(BaseModelWithTimestamps, UserBase):
    last_login: Optional[datetime] = None
    permissions: List[str] = []
    is_active: bool = True
    
    class Config:
        from_attributes = True

class UserResponse(User):
    # Exclude sensitive information
    pass

class UserListResponse(BaseModel):
    users: List[UserResponse]
    total: int
    page: int
    page_size: int

# Authentication models
class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserRegister(UserCreate):
    confirm_password: str
    
    @validator('confirm_password')
    def passwords_match(cls, v, values):
        if 'password' in values and v != values['password']:
            raise ValueError('Passwords do not match')
        return v

class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int

class TokenData(BaseModel):
    email: Optional[str] = None
    user_id: Optional[int] = None
    permissions: List[str] = []

class RefreshToken(BaseModel):
    refresh_token: str

# User search and filter models
class UserSearchParams(SearchParams):
    name: Optional[str] = None
    email: Optional[str] = None
    role: Optional[UserRole] = None
    department: Optional[str] = None
    status: Optional[UserStatus] = None

class UserFilterParams(BaseModel):
    role: Optional[List[UserRole]] = None
    department: Optional[List[str]] = None
    status: Optional[List[UserStatus]] = None
    permissions: Optional[List[str]] = None
    active_only: bool = False

# User analytics models
class UserStats(BaseModel):
    total_users: int
    active_users: int
    inactive_users: int
    users_by_role: Dict[str, int]
    users_by_department: Dict[str, int]
    users_by_status: Dict[str, int]
    recent_logins: int
    new_users_this_month: int

class UserActivity(BaseModel):
    user_id: int
    user_name: str
    last_login: Optional[datetime] = None
    login_count: int
    actions_performed: int
    last_action: Optional[datetime] = None
    active_sessions: int

class UserAnalytics(BaseModel):
    stats: UserStats
    activity: List[UserActivity]
    login_trends: Dict[str, int]
    department_activity: Dict[str, Dict[str, int]]

# Permission models
class Permission(BaseModel):
    id: Optional[int] = None
    name: str
    description: str
    category: str
    resource: str
    action: str

class Role(BaseModel):
    id: Optional[int] = None
    name: str
    description: str
    permissions: List[Permission] = []
    is_system_role: bool = False

class UserPermissions(BaseModel):
    user_id: int
    permissions: List[str]
    roles: List[str]
    effective_permissions: List[str]

# User profile models
class UserProfile(BaseModel):
    user_id: int
    avatar: Optional[str] = None
    bio: Optional[str] = Field(None, max_length=500)
    timezone: str = Field(default="UTC", max_length=50)
    language: str = Field(default="en", max_length=10)
    theme: str = Field(default="light", pattern="^(light|dark)$")
    notifications_enabled: bool = True
    email_notifications: bool = True

class UserPreferences(BaseModel):
    dashboard_layout: Optional[Dict] = None
    default_page_size: int = Field(default=20, ge=10, le=100)
    date_format: str = Field(default="YYYY-MM-DD", max_length=20)
    currency: str = Field(default="USD", max_length=3)
    number_format: str = Field(default="en-US", max_length=10)

# Extended user model
class UserDetailed(UserResponse):
    profile: Optional[UserProfile] = None
    preferences: Optional[UserPreferences] = None
    permissions_detail: Optional[UserPermissions] = None
    recent_activity: List[Dict] = []

# Bulk operations
class UserBulkUpdate(BaseModel):
    user_ids: List[int]
    updates: UserUpdate

class UserBulkAction(BaseModel):
    user_ids: List[int]
    action: str  # activate, deactivate, reset_password, etc.
    notes: Optional[str] = None

class UserBulkResponse(BaseModel):
    success: bool
    message: str
    updated_count: int
    failed_ids: List[int] = []
    errors: List[str] = []

# Export models
class UserExportParams(BaseModel):
    format: str = Field(default="csv", pattern="^(csv|xlsx|pdf)$")
    filters: Optional[UserFilterParams] = None
    include_fields: Optional[List[str]] = None
    include_permissions: bool = False
    include_activity: bool = False

class UserExportResponse(BaseModel):
    file_url: str
    filename: str
    format: str
    record_count: int
    generated_at: datetime

