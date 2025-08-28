"""
Authentication and password handling utilities
"""

from passlib.context import CryptContext
from typing import Optional, Dict, Any

# Password context for hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a plain password against its hash"""
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    """Generate password hash"""
    return pwd_context.hash(password)

def authenticate_user(user_service, email: str, password: str) -> Optional[Dict[str, Any]]:
    """Authenticate user with email and password"""
    user = user_service.get_user_by_email(email)
    if not user:
        return None
    
    # For CSV-based storage, we need to handle password verification
    stored_password = user.get("password")
    if not stored_password:
        return None
    
    if not verify_password(password, stored_password):
        return None
    
    return user

def is_user_active(user: Dict[str, Any]) -> bool:
    """Check if user is active"""
    return user.get("status") == "active" and user.get("is_active", True)

def has_permission(user: Dict[str, Any], permission: str) -> bool:
    """Check if user has specific permission"""
    user_permissions = user.get("permissions", [])
    if isinstance(user_permissions, str):
        # Handle case where permissions might be stored as comma-separated string
        user_permissions = [p.strip() for p in user_permissions.split(",")]
    
    return permission in user_permissions or "all" in user_permissions

def has_role(user: Dict[str, Any], role: str) -> bool:
    """Check if user has specific role"""
    user_role = user.get("role", "")
    return user_role == role

def is_admin(user: Dict[str, Any]) -> bool:
    """Check if user is admin"""
    return has_role(user, "Super Admin") or has_role(user, "Admin")

def can_access_resource(user: Dict[str, Any], resource: str, action: str) -> bool:
    """Check if user can access specific resource with given action"""
    # Super admin can access everything
    if has_role(user, "Super Admin"):
        return True
    
    # Check specific permissions
    permission = f"{resource}:{action}"
    if has_permission(user, permission):
        return True
    
    # Check wildcard permissions
    wildcard_permission = f"{resource}:*"
    if has_permission(user, wildcard_permission):
        return True
    
    # Check admin permissions for certain resources
    if is_admin(user) and resource in ["bills", "payments", "vendors", "users"]:
        return True
    
    return False

