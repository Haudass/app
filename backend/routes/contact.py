from fastapi import APIRouter, HTTPException, status
from models.contact import ContactMessage, ContactMessageCreate
from motor.motor_asyncio import AsyncIOMotorClient
import os
from typing import List
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/contact", tags=["contact"])

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL')
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'emergent_db')]


@router.post("", response_model=dict, status_code=status.HTTP_201_CREATED)
async def create_contact_message(message_data: ContactMessageCreate):
    """
    Créer un nouveau message de contact
    """
    try:
        # Create contact message object
        contact_message = ContactMessage(
            name=message_data.name,
            email=message_data.email,
            phone=message_data.phone,
            message=message_data.message
        )
        
        # Insert into database
        result = await db.contact_messages.insert_one(contact_message.dict())
        
        if result.inserted_id:
            logger.info(f"Contact message created: {contact_message.id}")
            return {
                "success": True,
                "message": "Message envoyé avec succès!",
                "id": contact_message.id
            }
        else:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Erreur lors de l'enregistrement du message"
            )
            
    except Exception as e:
        logger.error(f"Error creating contact message: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Une erreur s'est produite lors de l'envoi du message"
        )


@router.get("/messages", response_model=List[ContactMessage])
async def get_contact_messages(skip: int = 0, limit: int = 100):
    """
    Récupérer tous les messages de contact
    """
    try:
        messages = await db.contact_messages.find().sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
        return [ContactMessage(**msg) for msg in messages]
    except Exception as e:
        logger.error(f"Error fetching contact messages: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Erreur lors de la récupération des messages"
        )


@router.get("/messages/{message_id}", response_model=ContactMessage)
async def get_contact_message(message_id: str):
    """
    Récupérer un message de contact spécifique
    """
    try:
        message = await db.contact_messages.find_one({"id": message_id})
        if message:
            return ContactMessage(**message)
        else:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Message non trouvé"
            )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching contact message: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Erreur lors de la récupération du message"
        )


@router.patch("/messages/{message_id}/read", response_model=dict)
async def mark_message_as_read(message_id: str):
    """
    Marquer un message comme lu
    """
    try:
        result = await db.contact_messages.update_one(
            {"id": message_id},
            {"$set": {"read": True}}
        )
        
        if result.modified_count > 0:
            return {"success": True, "message": "Message marqué comme lu"}
        else:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Message non trouvé"
            )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error marking message as read: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Erreur lors de la mise à jour du message"
        )
