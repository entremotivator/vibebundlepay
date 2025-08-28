"""
Data Manager for Streamlit Dashboard
Handles data operations for both local CSV files and Google Sheets
"""

import pandas as pd
import streamlit as st
import os
from typing import Dict, List, Optional, Any
from .sheets_handler import sheets_handler

class DataManager:
    def __init__(self):
        self.data_dir = "/home/ubuntu/streamlit_dashboard/data"
        self.sheet_urls = {
            'payments': 'https://docs.google.com/spreadsheets/d/1JpY7MpBfwowh6ugIz6edolhXAkh2tn-VWqHv61y8nnA/edit?usp=sharing',
            'vendors': 'https://docs.google.com/spreadsheets/d/1yRB9Xdht4iLYx3XS5162WGiTd4cw4exwgJOEoFSs_4Q/edit?usp=sharing',
            'bills': 'https://docs.google.com/spreadsheets/d/1r-qs41tGJoFV_LLLYOk_e5FUAQCLq79ypX_sSVq34ms/edit?usp=sharing'
        }
        self.data_cache = {}
    
    def load_data(self, table_name: str, force_refresh: bool = False) -> pd.DataFrame:
        """Load data from either Google Sheets or local CSV"""
        if not force_refresh and table_name in self.data_cache:
            return self.data_cache[table_name]
        
        try:
            # Try to load from Google Sheets first
            if table_name in self.sheet_urls:
                df = sheets_handler.read_sheet_data(self.sheet_urls[table_name])
                if not df.empty:
                    self.data_cache[table_name] = df
                    return df
            
            # Fallback to local CSV
            csv_path = os.path.join(self.data_dir, f"{table_name}.csv")
            if os.path.exists(csv_path):
                df = pd.read_csv(csv_path)
                self.data_cache[table_name] = df
                return df
            else:
                st.error(f"No data found for {table_name}")
                return pd.DataFrame()
                
        except Exception as e:
            st.error(f"Failed to load data for {table_name}: {str(e)}")
            return pd.DataFrame()
    
    def save_data(self, table_name: str, data: pd.DataFrame, sync_to_sheets: bool = True) -> bool:
        """Save data to both local CSV and Google Sheets"""
        try:
            # Save to local CSV
            csv_path = os.path.join(self.data_dir, f"{table_name}.csv")
            data.to_csv(csv_path, index=False)
            
            # Update cache
            self.data_cache[table_name] = data
            
            # Sync to Google Sheets if enabled and URL available
            if sync_to_sheets and table_name in self.sheet_urls:
                success = sheets_handler.write_sheet_data(self.sheet_urls[table_name], data)
                if success:
                    st.success(f"✅ Data saved to {table_name} and synced to Google Sheets")
                else:
                    st.warning(f"⚠️ Data saved to {table_name} locally, but failed to sync to Google Sheets")
            else:
                st.success(f"✅ Data saved to {table_name} locally")
            
            return True
            
        except Exception as e:
            st.error(f"Failed to save data for {table_name}: {str(e)}")
            return False
    
    def add_record(self, table_name: str, record: Dict[str, Any], sync_to_sheets: bool = True) -> bool:
        """Add a new record to the specified table"""
        try:
            df = self.load_data(table_name)
            
            # Generate new ID if not provided
            if 'id' not in record or not record['id']:
                if not df.empty and 'id' in df.columns:
                    record['id'] = df['id'].max() + 1
                else:
                    record['id'] = 1
            
            # Convert record to DataFrame and append
            new_row = pd.DataFrame([record])
            df = pd.concat([df, new_row], ignore_index=True)
            
            return self.save_data(table_name, df, sync_to_sheets)
            
        except Exception as e:
            st.error(f"Failed to add record to {table_name}: {str(e)}")
            return False
    
    def update_record(self, table_name: str, record_id: int, updates: Dict[str, Any], sync_to_sheets: bool = True) -> bool:
        """Update an existing record in the specified table"""
        try:
            df = self.load_data(table_name)
            
            if df.empty or 'id' not in df.columns:
                st.error(f"No data or ID column found in {table_name}")
                return False
            
            # Find and update the record
            mask = df['id'] == record_id
            if not mask.any():
                st.error(f"Record with ID {record_id} not found in {table_name}")
                return False
            
            for column, value in updates.items():
                if column in df.columns:
                    df.loc[mask, column] = value
            
            return self.save_data(table_name, df, sync_to_sheets)
            
        except Exception as e:
            st.error(f"Failed to update record in {table_name}: {str(e)}")
            return False
    
    def delete_record(self, table_name: str, record_id: int, sync_to_sheets: bool = True) -> bool:
        """Delete a record from the specified table"""
        try:
            df = self.load_data(table_name)
            
            if df.empty or 'id' not in df.columns:
                st.error(f"No data or ID column found in {table_name}")
                return False
            
            # Remove the record
            df = df[df['id'] != record_id]
            
            return self.save_data(table_name, df, sync_to_sheets)
            
        except Exception as e:
            st.error(f"Failed to delete record from {table_name}: {str(e)}")
            return False
    
    def get_record(self, table_name: str, record_id: int) -> Optional[Dict[str, Any]]:
        """Get a specific record by ID"""
        try:
            df = self.load_data(table_name)
            
            if df.empty or 'id' not in df.columns:
                return None
            
            record = df[df['id'] == record_id]
            if record.empty:
                return None
            
            return record.iloc[0].to_dict()
            
        except Exception as e:
            st.error(f"Failed to get record from {table_name}: {str(e)}")
            return None
    
    def search_records(self, table_name: str, search_term: str, columns: List[str] = None) -> pd.DataFrame:
        """Search records in the specified table"""
        try:
            df = self.load_data(table_name)
            
            if df.empty:
                return df
            
            if not search_term:
                return df
            
            # If no specific columns provided, search all string columns
            if columns is None:
                columns = df.select_dtypes(include=['object']).columns.tolist()
            
            # Create search mask
            mask = pd.Series([False] * len(df))
            for column in columns:
                if column in df.columns:
                    mask |= df[column].astype(str).str.contains(search_term, case=False, na=False)
            
            return df[mask]
            
        except Exception as e:
            st.error(f"Failed to search records in {table_name}: {str(e)}")
            return pd.DataFrame()
    
    def get_summary_stats(self, table_name: str) -> Dict[str, Any]:
        """Get summary statistics for the specified table"""
        try:
            df = self.load_data(table_name)
            
            if df.empty:
                return {}
            
            stats = {
                'total_records': len(df),
                'columns': list(df.columns),
                'last_updated': pd.Timestamp.now().strftime('%Y-%m-%d %H:%M:%S')
            }
            
            # Add specific stats based on table type
            if table_name == 'bills':
                if 'amount' in df.columns:
                    stats['total_amount'] = df['amount'].sum()
                    stats['avg_amount'] = df['amount'].mean()
                if 'status' in df.columns:
                    stats['status_counts'] = df['status'].value_counts().to_dict()
            
            elif table_name == 'payments':
                if 'amount' in df.columns:
                    stats['total_payments'] = df['amount'].sum()
                    stats['avg_payment'] = df['amount'].mean()
                if 'status' in df.columns:
                    stats['status_counts'] = df['status'].value_counts().to_dict()
            
            elif table_name == 'vendors':
                if 'status' in df.columns:
                    stats['active_vendors'] = len(df[df['status'] == 'active'])
                    stats['inactive_vendors'] = len(df[df['status'] == 'inactive'])
                if 'totalSpent' in df.columns:
                    stats['total_vendor_spend'] = df['totalSpent'].sum()
            
            return stats
            
        except Exception as e:
            st.error(f"Failed to get summary stats for {table_name}: {str(e)}")
            return {}

# Global instance
data_manager = DataManager()

