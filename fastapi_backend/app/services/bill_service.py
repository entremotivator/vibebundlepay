"""
Bill service for handling bill operations
"""

from typing import Optional, List, Dict, Any
from datetime import datetime, date
import pandas as pd

class BillService:
    def __init__(self, csv_manager):
        self.csv_manager = csv_manager
        self.table_name = "bills"
    
    def get_all_bills(self, skip: int = 0, limit: int = 100) -> List[Dict[str, Any]]:
        """Get all bills with pagination"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return []
        
        # Apply pagination
        paginated_df = df.iloc[skip:skip + limit]
        return paginated_df.to_dict('records')
    
    def get_bills_count(self) -> int:
        """Get total number of bills"""
        df = self.csv_manager.load_csv(self.table_name)
        return len(df)
    
    def get_bill_by_id(self, bill_id: int) -> Optional[Dict[str, Any]]:
        """Get bill by ID"""
        return self.csv_manager.get_record(self.table_name, bill_id)
    
    def create_bill(self, bill_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Create a new bill"""
        # Add timestamps
        bill_data['upload_date'] = bill_data.get('upload_date', date.today().isoformat())
        bill_data['created_at'] = datetime.now().isoformat()
        bill_data['updated_at'] = datetime.now().isoformat()
        
        success = self.csv_manager.add_record(self.table_name, bill_data)
        if success:
            # Get the newly created bill
            df = self.csv_manager.load_csv(self.table_name)
            if not df.empty:
                return df.iloc[-1].to_dict()
        return None
    
    def update_bill(self, bill_id: int, updates: Dict[str, Any]) -> bool:
        """Update bill"""
        # Add update timestamp
        updates['updated_at'] = datetime.now().isoformat()
        
        return self.csv_manager.update_record(self.table_name, bill_id, updates)
    
    def delete_bill(self, bill_id: int) -> bool:
        """Delete bill"""
        return self.csv_manager.delete_record(self.table_name, bill_id)
    
    def search_bills(self, query: str) -> List[Dict[str, Any]]:
        """Search bills by vendor, invoice number, or description"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return []
        
        # Search in vendor, invoice_number, and description columns
        mask = (
            df['vendor'].str.contains(query, case=False, na=False) |
            df['invoice_number'].str.contains(query, case=False, na=False)
        )
        
        # Add description search if column exists
        if 'description' in df.columns:
            mask |= df['description'].str.contains(query, case=False, na=False)
        
        return df[mask].to_dict('records')
    
    def filter_bills(self, filters: Dict[str, Any]) -> List[Dict[str, Any]]:
        """Filter bills by various criteria"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return []
        
        # Apply filters
        if filters.get('status'):
            status_filter = filters['status']
            if isinstance(status_filter, list):
                df = df[df['status'].isin(status_filter)]
            else:
                df = df[df['status'] == status_filter]
        
        if filters.get('category'):
            category_filter = filters['category']
            if isinstance(category_filter, list):
                df = df[df['category'].isin(category_filter)]
            else:
                df = df[df['category'] == category_filter]
        
        if filters.get('vendor_ids'):
            df = df[df['vendor_id'].isin(filters['vendor_ids'])]
        
        if filters.get('approved_by'):
            approved_filter = filters['approved_by']
            if isinstance(approved_filter, list):
                df = df[df['approved_by'].isin(approved_filter)]
            else:
                df = df[df['approved_by'] == approved_filter]
        
        # Date range filter
        if filters.get('date_range'):
            date_range = filters['date_range']
            if date_range.get('start_date'):
                df = df[pd.to_datetime(df['due_date']) >= pd.to_datetime(date_range['start_date'])]
            if date_range.get('end_date'):
                df = df[pd.to_datetime(df['due_date']) <= pd.to_datetime(date_range['end_date'])]
        
        # Amount range filter
        if filters.get('amount_range'):
            amount_range = filters['amount_range']
            if amount_range.get('min_amount') is not None:
                df = df[df['amount'] >= amount_range['min_amount']]
            if amount_range.get('max_amount') is not None:
                df = df[df['amount'] <= amount_range['max_amount']]
        
        # Overdue filter
        if filters.get('overdue_only'):
            today = date.today()
            df = df[
                (pd.to_datetime(df['due_date']).dt.date < today) & 
                (df['status'] != 'completed')
            ]
        
        return df.to_dict('records')
    
    def get_bill_stats(self) -> Dict[str, Any]:
        """Get bill statistics"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return {
                'total_bills': 0,
                'total_amount': 0.0,
                'average_amount': 0.0,
                'pending_bills': 0,
                'approved_bills': 0,
                'completed_bills': 0,
                'overdue_bills': 0,
                'bills_by_status': {},
                'bills_by_category': {},
                'monthly_trend': {}
            }
        
        # Calculate overdue bills
        today = date.today()
        overdue_mask = (
            (pd.to_datetime(df['due_date']).dt.date < today) & 
            (df['status'] != 'completed')
        )
        overdue_bills = len(df[overdue_mask])
        
        # Monthly trend (last 12 months)
        df['due_date'] = pd.to_datetime(df['due_date'])
        monthly_trend = df.groupby(df['due_date'].dt.to_period('M')).agg({
            'amount': 'sum',
            'id': 'count'
        }).to_dict()
        
        return {
            'total_bills': len(df),
            'total_amount': float(df['amount'].sum()),
            'average_amount': float(df['amount'].mean()),
            'pending_bills': len(df[df['status'] == 'pending']),
            'approved_bills': len(df[df['status'] == 'approved']),
            'completed_bills': len(df[df['status'] == 'completed']),
            'overdue_bills': overdue_bills,
            'bills_by_status': df['status'].value_counts().to_dict(),
            'bills_by_category': df['category'].value_counts().to_dict() if 'category' in df.columns else {},
            'monthly_trend': {
                str(period): {'amount': amount, 'count': count} 
                for period, amount, count in zip(
                    monthly_trend.get('amount', {}).keys(),
                    monthly_trend.get('amount', {}).values(),
                    monthly_trend.get('id', {}).values()
                )
            }
        }
    
    def bulk_update_bills(self, bill_ids: List[int], updates: Dict[str, Any]) -> Dict[str, Any]:
        """Bulk update multiple bills"""
        success_count = 0
        failed_ids = []
        
        for bill_id in bill_ids:
            if self.update_bill(bill_id, updates.copy()):
                success_count += 1
            else:
                failed_ids.append(bill_id)
        
        return {
            'success_count': success_count,
            'failed_ids': failed_ids,
            'total_requested': len(bill_ids)
        }
    
    def get_bills_by_vendor(self, vendor_id: int) -> List[Dict[str, Any]]:
        """Get all bills for a specific vendor"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return []
        
        vendor_bills = df[df['vendor_id'] == vendor_id]
        return vendor_bills.to_dict('records')
    
    def get_bills_by_status(self, status: str) -> List[Dict[str, Any]]:
        """Get all bills with specific status"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return []
        
        status_bills = df[df['status'] == status]
        return status_bills.to_dict('records')
    
    def approve_bill(self, bill_id: int, approved_by: str) -> bool:
        """Approve a bill"""
        return self.update_bill(bill_id, {
            'status': 'approved',
            'approved_by': approved_by,
            'approved_date': datetime.now().isoformat()
        })
    
    def reject_bill(self, bill_id: int, rejected_by: str, reason: str = None) -> bool:
        """Reject a bill"""
        updates = {
            'status': 'rejected',
            'rejected_by': rejected_by,
            'rejected_date': datetime.now().isoformat()
        }
        if reason:
            updates['rejection_reason'] = reason
        
        return self.update_bill(bill_id, updates)
    
    def complete_bill(self, bill_id: int, paid_date: date = None) -> bool:
        """Mark bill as completed"""
        return self.update_bill(bill_id, {
            'status': 'completed',
            'paid_date': (paid_date or date.today()).isoformat(),
            'completed_date': datetime.now().isoformat()
        })

