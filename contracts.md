# Contrat API - La Cabane du pêcheur

## Données Mock actuelles (mock.js)
- `businessInfo`: Informations de l'entreprise (statique, pas besoin de backend)
- `fishProducts`: Liste des produits de poisson (statique pour l'instant)
- `meatProducts`: Liste des produits de viande (statique pour l'instant)
- `submitContactForm()`: Fonction mock pour soumettre le formulaire

## Backend à implémenter

### 1. Modèles MongoDB

#### ContactMessage
```python
{
    "id": str (UUID),
    "name": str,
    "email": str,
    "phone": str,
    "message": str,
    "created_at": datetime,
    "read": bool (default: False)
}
```

### 2. Endpoints API

#### POST /api/contact
**Description**: Soumettre un message de contact
**Body**:
```json
{
    "name": "string",
    "email": "string",
    "phone": "string",
    "message": "string"
}
```
**Response 200**:
```json
{
    "success": true,
    "message": "Message envoyé avec succès!",
    "id": "uuid"
}
```

#### GET /api/contact/messages
**Description**: Récupérer tous les messages (pour futur admin)
**Response 200**:
```json
[
    {
        "id": "uuid",
        "name": "string",
        "email": "string",
        "phone": "string",
        "message": "string",
        "created_at": "datetime",
        "read": false
    }
]
```

## Intégration Frontend-Backend

### Fichiers à modifier:
1. **Home.jsx**:
   - Remplacer `submitContactForm` de mock.js par un appel API réel
   - Utiliser axios pour POST vers `/api/contact`
   - Gérer les erreurs et succès avec toast

### Flux de soumission:
1. Utilisateur remplit le formulaire
2. Frontend envoie POST vers `${BACKEND_URL}/api/contact`
3. Backend valide et enregistre dans MongoDB
4. Backend retourne succès/erreur
5. Frontend affiche toast de confirmation
