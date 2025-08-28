"""
User service for handling user operations
"""

from typing import Optional, List, Dict, Any
from datetime import datetime
import pandas as pd

class UserService:
    def __init__(self, csv_manager):
        self.csv_manager = csv_manager
        self.table_name = "admin-users"
    
    def get_all_users(self, skip: int = 0, limit: int = 100) -> List[Dict[str, Any]]:
        """Get all users with pagination"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return []
        
        # Apply pagination
        paginated_df = df.iloc[skip:skip + limit]
        return paginated_df.to_dict('records')
    
    def get_user_by_id(self, user_id: int) -> Optional[Dict[str, Any]]:
        """Get user by ID"""
        return self.csv_manager.get_record(self.table_name, user_id)
    
    def get_user_by_email(self, email: str) -> Optional[Dict[str, Any]]:
        """Get user by email"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return None
        
        user_records = df[df['email'] == email]
        if user_records.empty:
            return None
        
        return user_records.iloc[0].to_dict()
    
    def create_user(self, user_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Create a new user"""
        # Add timestamps
        user_data['createdAt'] = datetime.now().isoformat()
        user_data['lastLogin'] = None
        user_data['status'] = user_data.get('status', 'active')
        user_data['is_active'] = True
        
        # Convert permissions list to string if needed
        if isinstance(user_data.get('permissions'), list):
            user_data['permissions'] = ','.join(user_data['permissions'])
        
        success = self.csv_manager.add_record(self.table_name, user_data)
        if success:
            return self.get_user_by_email(user_data['email'])
        return None
    
    def update_user(self, user_id: int, updates: Dict[str, Any]) -> bool:
        """Update user"""
        # Add update timestamp
        updates['updated_at'] = datetime.now().isoformat()
        
        # Convert permissions list to string if needed
        if isinstance(updates.get('permissions'), list):
            updates['permissions'] = ','.join(updates['permissions'])
        
        return self.csv_manager.update_record(self.table_name, user_id, updates)
    
    def delete_user(self, user_id: int) -> bool:
        """Delete user"""
        return self.csv_manager.delete_record(self.table_name, user_id)
    
    def update_last_login(self, user_id: int) -> bool:
        """Update user's last login timestamp"""
        return self.update_user(user_id, {'lastLogin': datetime.now().isoformat()})
    
    def search_users(self, query: str) -> List[Dict[str, Any]]:
        """Search users by name or email"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return []
        
        # Search in firstName, lastName, and email columns
        mask = (
            df['firstName'].str.contains(query, case=False, na=False) |
            df['lastName'].str.contains(query, case=False, na=False) |
            df['email'].str.contains(query, case=False, na=False)
        )
        
        return df[mask].to_dict('records')
    
    def filter_users(self, filters: Dict[str, Any]) -> List[Dict[str, Any]]:
        """Filter users by various criteria"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return []
        
        # Apply filters
        if filters.get('role'):
            df = df[df['role'].isin(filters['role']) if isinstance(filters['role'], list) else df['role'] == filters['role']]
        
        if filters.get('department'):
            df = df[df['department'].isin(filters['department']) if isinstance(filters['department'], list) else df['department'] == filters['department']]
        
        if filters.get('status'):
            df = df[df['status'].isin(filters['status']) if isinstance(filters['status'], list) else df['status'] == filters['status']]
        
        if filters.get('active_only'):
            df = df[df['status'] == 'active']
        
        return df.to_dict('records')
    
    def get_user_stats(self) -> Dict[str, Any]:
        """Get user statistics"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return {
                'total_users': 0,
                'active_users': 0,
                'inactive_users': 0,
                'users_by_role': {},
                'users_by_department': {},
                'users_by_status': {}
            }
        
        return {
            'total_users': len(df),
            'active_users': len(df[df['status'] == 'active']),
            'inactive_users': len(df[df['status'] != 'active']),
            'users_by_role': df['role'].value_counts().to_dict(),
            'users_by_department': df['department'].value_counts().to_dict(),
            'users_by_status': df['status'].value_counts().to_dict()
        }
    
    def bulk_update_users(self, user_ids: List[int], updates: Dict[str, Any]) -> Dict[str, Any]:
        """Bulk update multiple users"""
        success_count = 0
        failed_ids = []
        
        for user_id in user_ids:
            if self.update_user(user_id, updates.copy()):
                success_count += 1
            else:
                failed_ids.append(user_id)
        
        return {
            'success_count': success_count,
            'failed_ids': failed_ids,
            'total_requested': len(user_ids)
        }
    
    def get_user_permissions(self, user_id: int) -> List[str]:
        """Get user permissions as list"""
        user = self.get_user_by_id(user_id)
        if not user:
            return []
        
        permissions = user.get('permissions', '')
        if isinstance(permissions, str):
            return [p.strip() for p in permissions.split(',') if p.strip()]
        elif isinstance(permissions, list):
            return permissions
        else:
            return []
    
    def update_user_permissions(self, user_id: int, permissions: List[str]) -> bool:
        """Update user permissions"""
        return self.update_user(user_id, {'permissions': permissions})
    
    def activate_user(self, user_id: int) -> bool:
        """Activate user"""
        return self.update_user(user_id, {'status': 'active', 'is_active': True})
    
    def deactivate_user(self, user_id: int) -> bool:
        """Deactivate user"""
        return self.update_user(user_id, {'status': 'inactive', 'is_active': False})

