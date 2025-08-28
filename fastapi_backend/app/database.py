"""
Database configuration and connection management
"""

from sqlalchemy import create_engine, MetaData
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.pool import StaticPool
from .config import settings
import pandas as pd
import os

# Create SQLAlchemy engine
if settings.database_url.startswith("sqlite"):
    engine = create_engine(
        settings.database_url,
        connect_args={
            "check_same_thread": False,
            "timeout": 20
        },
        poolclass=StaticPool,
        echo=settings.debug
    )
else:
    engine = create_engine(
        settings.database_url,
        echo=settings.debug
    )

# Create SessionLocal class
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Create Base class
Base = declarative_base()

# Dependency to get database session
def get_db() -> Session:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# CSV Data Manager for fallback
class CSVDataManager:
    """Manages CSV data operations as fallback when database is not available"""
    
    def __init__(self, data_dir: str):
        self.data_dir = data_dir
        self.ensure_data_dir()
    
    def ensure_data_dir(self):
        """Ensure data directory exists"""
        os.makedirs(self.data_dir, exist_ok=True)
    
    def get_csv_path(self, table_name: str) -> str:
        """Get CSV file path for table"""
        return os.path.join(self.data_dir, f"{table_name}.csv")
    
    def load_csv(self, table_name: str) -> pd.DataFrame:
        """Load data from CSV file"""
        try:
            csv_path = self.get_csv_path(table_name)
            if os.path.exists(csv_path):
                return pd.read_csv(csv_path)
            return pd.DataFrame()
        except Exception as e:
            print(f"Error loading CSV {table_name}: {e}")
            return pd.DataFrame()
    
    def save_csv(self, table_name: str, data: pd.DataFrame) -> bool:
        """Save data to CSV file"""
        try:
            csv_path = self.get_csv_path(table_name)
            data.to_csv(csv_path, index=False)
            return True
        except Exception as e:
            print(f"Error saving CSV {table_name}: {e}")
            return False
    
    def add_record(self, table_name: str, record: dict) -> bool:
        """Add a record to CSV file"""
        try:
            df = self.load_csv(table_name)
            
            # Generate ID if not provided
            if 'id' not in record or not record['id']:
                if not df.empty and 'id' in df.columns:
                    record['id'] = int(df['id'].max()) + 1
                else:
                    record['id'] = 1
            
            # Add record
            new_row = pd.DataFrame([record])
            df = pd.concat([df, new_row], ignore_index=True)
            
            return self.save_csv(table_name, df)
        except Exception as e:
            print(f"Error adding record to {table_name}: {e}")
            return False
    
    def update_record(self, table_name: str, record_id: int, updates: dict) -> bool:
        """Update a record in CSV file"""
        try:
            df = self.load_csv(table_name)
            
            if df.empty or 'id' not in df.columns:
                return False
            
            # Find and update record
            mask = df['id'] == record_id
            if not mask.any():
                return False
            
            for column, value in updates.items():
                if column in df.columns:
                    df.loc[mask, column] = value
            
            return self.save_csv(table_name, df)
        except Exception as e:
            print(f"Error updating record in {table_name}: {e}")
            return False
    
    def delete_record(self, table_name: str, record_id: int) -> bool:
        """Delete a record from CSV file"""
        try:
            df = self.load_csv(table_name)
            
            if df.empty or 'id' not in df.columns:
                return False
            
            # Remove record
            df = df[df['id'] != record_id]
            
            return self.save_csv(table_name, df)
        except Exception as e:
            print(f"Error deleting record from {table_name}: {e}")
            return False
    
    def get_record(self, table_name: str, record_id: int) -> dict:
        """Get a specific record by ID"""
        try:
            df = self.load_csv(table_name)
            
            if df.empty or 'id' not in df.columns:
                return {}
            
            record = df[df['id'] == record_id]
            if record.empty:
                return {}
            
            return record.iloc[0].to_dict()
        except Exception as e:
            print(f"Error getting record from {table_name}: {e}")
            return {}

# Create CSV data manager instance
from .config import DATA_DIR
csv_manager = CSVDataManager(DATA_DIR)

