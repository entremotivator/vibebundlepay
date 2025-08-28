"""
Google Sheets Handler for Streamlit Dashboard
Handles reading and writing data to Google Sheets
"""

import gspread
import pandas as pd
import streamlit as st
from google.oauth2.service_account import Credentials
import json
import os
from typing import Dict, List, Optional, Any

class GoogleSheetsHandler:
    def __init__(self):
        self.gc = None
        self.credentials = None
        self.setup_credentials()
    
    def setup_credentials(self):
        """Setup Google Sheets API credentials"""
        try:
            # Try to get credentials from Streamlit secrets
            if hasattr(st, 'secrets') and 'gcp_service_account' in st.secrets:
                credentials_info = dict(st.secrets["gcp_service_account"])
                self.credentials = Credentials.from_service_account_info(
                    credentials_info,
                    scopes=[
                        "https://www.googleapis.com/auth/spreadsheets",
                        "https://www.googleapis.com/auth/drive"
                    ]
                )
            else:
                # For development, we'll use a simplified approach
                # In production, you would need proper service account credentials
                st.warning("⚠️ Google Sheets credentials not configured. Using demo mode.")
                return
            
            self.gc = gspread.authorize(self.credentials)
            
        except Exception as e:
            st.error(f"Failed to setup Google Sheets credentials: {str(e)}")
            self.gc = None
    
    def extract_sheet_id(self, url: str) -> str:
        """Extract sheet ID from Google Sheets URL"""
        try:
            if '/d/' in url:
                sheet_id = url.split('/d/')[1].split('/')[0]
                return sheet_id
            else:
                return url  # Assume it's already a sheet ID
        except Exception as e:
            st.error(f"Failed to extract sheet ID from URL: {str(e)}")
            return ""
    
    def read_sheet_data(self, sheet_url: str, worksheet_name: str = None) -> pd.DataFrame:
        """Read data from Google Sheets and return as DataFrame"""
        try:
            if not self.gc:
                st.warning("Google Sheets not configured. Loading from local CSV files.")
                return pd.DataFrame()
            
            sheet_id = self.extract_sheet_id(sheet_url)
            sheet = self.gc.open_by_key(sheet_id)
            
            if worksheet_name:
                worksheet = sheet.worksheet(worksheet_name)
            else:
                worksheet = sheet.sheet1  # Default to first sheet
            
            # Get all records as list of dictionaries
            records = worksheet.get_all_records()
            df = pd.DataFrame(records)
            
            return df
            
        except Exception as e:
            st.error(f"Failed to read from Google Sheets: {str(e)}")
            return pd.DataFrame()
    
    def write_sheet_data(self, sheet_url: str, data: pd.DataFrame, worksheet_name: str = None) -> bool:
        """Write DataFrame to Google Sheets"""
        try:
            if not self.gc:
                st.warning("Google Sheets not configured. Cannot write data.")
                return False
            
            sheet_id = self.extract_sheet_id(sheet_url)
            sheet = self.gc.open_by_key(sheet_id)
            
            if worksheet_name:
                try:
                    worksheet = sheet.worksheet(worksheet_name)
                except:
                    # Create worksheet if it doesn't exist
                    worksheet = sheet.add_worksheet(title=worksheet_name, rows=1000, cols=20)
            else:
                worksheet = sheet.sheet1
            
            # Clear existing data
            worksheet.clear()
            
            # Convert DataFrame to list of lists
            data_list = [data.columns.tolist()] + data.values.tolist()
            
            # Update the worksheet
            worksheet.update(data_list)
            
            return True
            
        except Exception as e:
            st.error(f"Failed to write to Google Sheets: {str(e)}")
            return False
    
    def append_row(self, sheet_url: str, row_data: List[Any], worksheet_name: str = None) -> bool:
        """Append a single row to Google Sheets"""
        try:
            if not self.gc:
                st.warning("Google Sheets not configured. Cannot append data.")
                return False
            
            sheet_id = self.extract_sheet_id(sheet_url)
            sheet = self.gc.open_by_key(sheet_id)
            
            if worksheet_name:
                worksheet = sheet.worksheet(worksheet_name)
            else:
                worksheet = sheet.sheet1
            
            worksheet.append_row(row_data)
            return True
            
        except Exception as e:
            st.error(f"Failed to append row to Google Sheets: {str(e)}")
            return False
    
    def update_cell(self, sheet_url: str, row: int, col: int, value: Any, worksheet_name: str = None) -> bool:
        """Update a specific cell in Google Sheets"""
        try:
            if not self.gc:
                st.warning("Google Sheets not configured. Cannot update cell.")
                return False
            
            sheet_id = self.extract_sheet_id(sheet_url)
            sheet = self.gc.open_by_key(sheet_id)
            
            if worksheet_name:
                worksheet = sheet.worksheet(worksheet_name)
            else:
                worksheet = sheet.sheet1
            
            worksheet.update_cell(row, col, value)
            return True
            
        except Exception as e:
            st.error(f"Failed to update cell in Google Sheets: {str(e)}")
            return False

# Global instance
sheets_handler = GoogleSheetsHandler()

