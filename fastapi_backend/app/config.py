"""
Application configuration settings
"""

from pydantic_settings import BaseSettings
from typing import Optional
import os

class Settings(BaseSettings):
    # Application settings
    app_name: str = "BundlPay API"
    app_version: str = "1.0.0"
    debug: bool = True
    
    # Database settings
    database_url: str = "sqlite:///./bundlpay.db"
    
    # Security settings
    secret_key: str = "your-secret-key-change-in-production"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    refresh_token_expire_days: int = 7
    
    # Google Sheets settings
    google_credentials_file: Optional[str] = None
    sheets_scope: list = [
        "https://www.googleapis.com/auth/spreadsheets",
        "https://www.googleapis.com/auth/drive"
    ]
    
    # Google Sheets URLs
    payments_sheet_url: str = "https://docs.google.com/spreadsheets/d/1JpY7MpBfwowh6ugIz6edolhXAkh2tn-VWqHv61y8nnA/edit?usp=sharing"
    vendors_sheet_url: str = "https://docs.google.com/spreadsheets/d/1yRB9Xdht4iLYx3XS5162WGiTd4cw4exwgJOEoFSs_4Q/edit?usp=sharing"
    bills_sheet_url: str = "https://docs.google.com/spreadsheets/d/1r-qs41tGJoFV_LLLYOk_e5FUAQCLq79ypX_sSVq34ms/edit?usp=sharing"
    
    # Redis settings
    redis_url: str = "redis://localhost:6379"
    
    # File upload settings
    upload_dir: str = "./uploads"
    max_file_size: int = 10 * 1024 * 1024  # 10MB
    allowed_file_types: list = [".pdf", ".jpg", ".jpeg", ".png", ".csv", ".xlsx"]
    
    # Email settings
    smtp_server: Optional[str] = None
    smtp_port: int = 587
    smtp_username: Optional[str] = None
    smtp_password: Optional[str] = None
    
    # Webhook settings
    webhook_timeout: int = 30
    webhook_retry_attempts: int = 3
    
    # Rate limiting
    rate_limit_requests: int = 100
    rate_limit_window: int = 60  # seconds
    
    # Pagination
    default_page_size: int = 20
    max_page_size: int = 100
    
    # CORS settings
    cors_origins: list = ["*"]
    cors_methods: list = ["*"]
    cors_headers: list = ["*"]
    
    class Config:
        env_file = ".env"
        case_sensitive = False

# Create settings instance
settings = Settings()

# Data directory path
DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "streamlit_dashboard", "data")

# Ensure upload directory exists
os.makedirs(settings.upload_dir, exist_ok=True)

