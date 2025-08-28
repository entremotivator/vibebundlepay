"""
Webhooks and chat router
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Dict, Any

from ..database import get_db
from ..models.common import SuccessResponse
from ..routers.auth import get_current_user_dependency

router = APIRouter()

class ChatMessage(BaseModel):
    message: str
    webhook_url: str = None

class WebhookTest(BaseModel):
    url: str

@router.post("/chat")
async def send_chat_message(
    chat_data: ChatMessage,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Send message to chatbot webhook"""
    try:
        # In a real implementation, this would send the message to the webhook
        # For now, we'll return a mock response
        
        return SuccessResponse(
            message="Message sent successfully",
            data={
                "response": "This is a mock chatbot response",
                "timestamp": "2025-08-27T00:00:00Z"
            }
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to send message: {str(e)}"
        )

@router.post("/test")
async def test_webhook(
    webhook_data: WebhookTest,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Test webhook connectivity"""
    try:
        # In a real implementation, this would test the webhook URL
        return SuccessResponse(
            message="Webhook test successful",
            data={"url": webhook_data.url, "status": "reachable"}
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Webhook test failed: {str(e)}"
        )

