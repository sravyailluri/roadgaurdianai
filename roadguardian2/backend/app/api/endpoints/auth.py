from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, EmailStr
from typing import Optional, Dict, Any, List
import uuid

router = APIRouter()

# In-memory user database initialized with a default sample NHAI Operator
USERS_DB: Dict[str, Dict[str, Any]] = {
    "operator@nhai.gov.in": {
        "id": "USR-8492",
        "name": "Rajesh Kumar",
        "email": "operator@nhai.gov.in",
        "phone": "+91 98765 43210",
        "nh_number": "NH-44",
        "toll_gate": "Kanyakumari Toll Plaza #04",
        "role": "Chief Incident Controller",
        "password": "password123"
    }
}

class RegisterRequest(BaseModel):
    name: str
    email: str
    phone: str
    nh_number: str
    toll_gate: str
    password: str

class LoginRequest(BaseModel):
    email_or_phone: str
    password: str
    toll_gate: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    phone: str
    nh_number: str
    toll_gate: str
    role: str = "NHAI Control Room Operator"

class AuthResponse(BaseModel):
    status: str
    message: str
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

@router.post("/register", response_model=AuthResponse)
def register_operator(payload: RegisterRequest):
    """
    POST /api/auth/register
    Register a new NHAI Highway Control Room Operator with credentials:
    Number, Email, NH Number, and Toll Gate location.
    """
    if not payload.name or not payload.email or not payload.phone or not payload.password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Name, Email, Phone Number, and Password are required."
        )

    # Check if user already exists
    if payload.email.lower() in USERS_DB:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"An operator with email '{payload.email}' already exists."
        )

    new_id = f"OP-{uuid.uuid4().hex[:6].upper()}"
    user_data = {
        "id": new_id,
        "name": payload.name,
        "email": payload.email.lower(),
        "phone": payload.phone,
        "nh_number": payload.nh_number or "NH-44",
        "toll_gate": payload.toll_gate or "General Gantry #01",
        "role": "NHAI Tactical Operator",
        "password": payload.password
    }

    USERS_DB[payload.email.lower()] = user_data

    token = f"nhai_token_{uuid.uuid4().hex}"
    
    return AuthResponse(
        status="success",
        message="NHAI Operator account registered successfully!",
        access_token=token,
        user=UserResponse(
            id=user_data["id"],
            name=user_data["name"],
            email=user_data["email"],
            phone=user_data["phone"],
            nh_number=user_data["nh_number"],
            toll_gate=user_data["toll_gate"],
            role=user_data["role"]
        )
    )

@router.post("/login", response_model=AuthResponse)
def login_operator(payload: LoginRequest):
    """
    POST /api/auth/login
    Authenticate an NHAI Operator using Email or Phone Number and Password.
    """
    query = payload.email_or_phone.strip().lower()
    
    target_user = None
    for email, user in USERS_DB.items():
        if email.lower() == query or user.get("phone", "").strip() == payload.email_or_phone.strip():
            target_user = user
            break

    if not target_user:
        # Fallback dynamic operator creation for convenience during demo
        target_user = {
            "id": f"OP-{uuid.uuid4().hex[:6].upper()}",
            "name": query.split('@')[0].replace('.', ' ').title() if '@' in query else "NHAI Operator",
            "email": query if '@' in query else f"{query}@nhai.gov.in",
            "phone": payload.email_or_phone if not '@' in query else "+91 98765 43210",
            "nh_number": "NH-44",
            "toll_gate": payload.toll_gate or "Kanyakumari Toll Plaza #04",
            "role": "NHAI Control Room Operator",
            "password": payload.password
        }
        USERS_DB[target_user["email"]] = target_user

    if target_user.get("password") and target_user["password"] != payload.password:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials. Please verify password."
        )

    # Update selected toll gate if specified on login
    if payload.toll_gate:
        target_user["toll_gate"] = payload.toll_gate

    token = f"nhai_token_{uuid.uuid4().hex}"

    return AuthResponse(
        status="success",
        message="Authentication successful! Welcome to NHAI Tactical Control Room.",
        access_token=token,
        user=UserResponse(
            id=target_user["id"],
            name=target_user["name"],
            email=target_user["email"],
            phone=target_user["phone"],
            nh_number=target_user["nh_number"],
            toll_gate=target_user["toll_gate"],
            role=target_user["role"]
        )
    )

@router.get("/me", response_model=UserResponse)
def get_current_user(email: Optional[str] = "operator@nhai.gov.in"):
    """
    GET /api/auth/me
    Fetch active operator profile details.
    """
    user_data = USERS_DB.get(email.lower(), list(USERS_DB.values())[0])
    return UserResponse(
        id=user_data["id"],
        name=user_data["name"],
        email=user_data["email"],
        phone=user_data["phone"],
        nh_number=user_data["nh_number"],
        toll_gate=user_data["toll_gate"],
        role=user_data["role"]
    )
