"""
Payment service for handling payment operations
"""

from typing import Optional, List, Dict, Any
from datetime import datetime, date
import pandas as pd

class PaymentService:
    def __init__(self, csv_manager):
        self.csv_manager = csv_manager
        self.table_name = "payments"
    
    def get_all_payments(self, skip: int = 0, limit: int = 100) -> List[Dict[str, Any]]:
        """Get all payments with pagination"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return []
        
        # Apply pagination
        paginated_df = df.iloc[skip:skip + limit]
        return paginated_df.to_dict('records')
    
    def get_payments_count(self) -> int:
        """Get total number of payments"""
        df = self.csv_manager.load_csv(self.table_name)
        return len(df)
    
    def get_payment_by_id(self, payment_id: int) -> Optional[Dict[str, Any]]:
        """Get payment by ID"""
        return self.csv_manager.get_record(self.table_name, payment_id)
    
    def create_payment(self, payment_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Create a new payment"""
        # Add timestamps
        payment_data['created_at'] = datetime.now().isoformat()
        payment_data['updated_at'] = datetime.now().isoformat()
        
        success = self.csv_manager.add_record(self.table_name, payment_data)
        if success:
            # Get the newly created payment
            df = self.csv_manager.load_csv(self.table_name)
            if not df.empty:
                return df.iloc[-1].to_dict()
        return None
    
    def update_payment(self, payment_id: int, updates: Dict[str, Any]) -> bool:
        """Update payment"""
        # Add update timestamp
        updates['updated_at'] = datetime.now().isoformat()
        
        return self.csv_manager.update_record(self.table_name, payment_id, updates)
    
    def delete_payment(self, payment_id: int) -> bool:
        """Delete payment"""
        return self.csv_manager.delete_record(self.table_name, payment_id)
    
    def search_payments(self, query: str) -> List[Dict[str, Any]]:
        """Search payments by vendor, reference, or description"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return []
        
        # Search in vendor, reference, and description columns
        mask = (
            df['vendor'].str.contains(query, case=False, na=False) |
            df['reference'].str.contains(query, case=False, na=False)
        )
        
        # Add description search if column exists
        if 'description' in df.columns:
            mask |= df['description'].str.contains(query, case=False, na=False)
        
        return df[mask].to_dict('records')
    
    def get_payment_stats(self) -> Dict[str, Any]:
        """Get payment statistics"""
        df = self.csv_manager.load_csv(self.table_name)
        if df.empty:
            return {
                'total_payments': 0,
                'total_amount': 0.0,
                'average_amount': 0.0,
                'incoming_total': 0.0,
                'outgoing_total': 0.0,
                'net_cash_flow': 0.0,
                'completed_payments': 0,
                'pending_payments': 0,
                'failed_payments': 0,
                'payments_by_status': {},
                'payments_by_method': {},
                'payments_by_category': {},
                'monthly_trend': {}
            }
        
        # Calculate totals by type
        incoming_total = float(df[df['type'] == 'incoming']['amount'].sum())
        outgoing_total = float(df[df['type'] == 'outgoing']['amount'].sum())
        
        return {
            'total_payments': len(df),
            'total_amount': float(df['amount'].sum()),
            'average_amount': float(df['amount'].mean()),
            'incoming_total': incoming_total,
            'outgoing_total': outgoing_total,
            'net_cash_flow': incoming_total - outgoing_total,
            'completed_payments': len(df[df['status'] == 'completed']),
            'pending_payments': len(df[df['status'] == 'processing']),
            'failed_payments': len(df[df['status'] == 'failed']),
            'payments_by_status': df['status'].value_counts().to_dict(),
            'payments_by_method': df['method'].value_counts().to_dict(),
            'payments_by_category': df['category'].value_counts().to_dict() if 'category' in df.columns else {},
            'monthly_trend': {}
        }

