from datetime import datetime, timedelta, timezone
from typing import Literal, Optional
import bcrypt
import jwt
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from database import SessionLocal
from models import User

# Bu dosyadaki adresleri ana uygulamaya bağlamak için yönlendirici oluşturuyoruz
router = APIRouter(tags=["Giriş ve Kayıt İşlemleri"])

# Dijital kimlik kartlarını (JWT) imzalayacağımız gizli mühür
SECRET_KEY = "implant-kds-cok-gizli-anahtar"
ALGORITHM = "HS256"

# --- PROJE YÖNETİCİLERİ GÜVENLİK AYARLARI ---
# Sadece bu listedeki e-postalar Admin rolüyle kayıt olabilir (küçük harfle yazın)
ALLOWED_ADMIN_EMAILS = [
    "bayargulyaz47@gmail.com",
    "kelekcierjan21@gmail.com",
    "dbozkurt108@gmail.com",
    "rmyfrdvs1881@gmail.com",
]

# Admin kaydı için gereken gizli proje yöneticisi davet kodu
ADMIN_INVITE_CODE = "CODECLEAN_ADMIN"


# Veritabanına bağlanıp işimiz bitince bağlantıyı güvenle kapatan yardımcı fonksiyon
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# --- DIŞARIDAN GELECEK VERİLERİN KURALLARI ---
class RegisterRequest(BaseModel):
    email: str
    password: str
    # Sadece projedeki şu 4 rolün girilmesine izin veriyoruz:
    role: Literal["Admin", "Hekim", "Öğrenci", "Hasta"]
    admin_code: Optional[str] = ""


class LoginRequest(BaseModel):
    email: str
    password: str


# --- 1. KAYIT OLMA (REGISTER) KAPISI ---
@router.post("/register")
def register(data: RegisterRequest, db: Session = Depends(get_db)):
    # 0. Güvenlik Kontrolü: Admin rolünü sadece izinli proje yöneticileri alabilir
    if data.role == "Admin":
        email_temiz = data.email.strip().lower()
        girilen_kod = (data.admin_code or "").strip()

        if email_temiz not in ALLOWED_ADMIN_EMAILS or girilen_kod != ADMIN_INVITE_CODE:
            raise HTTPException(
                status_code=403,
                detail="Yetkisiz işlem: Admin rolü yalnızca proje yöneticilerine özeldir!"
            )

    # 1. Kontrol: Bu e-posta adresiyle daha önce kayıt olunmuş mu?
    existing_user = db.query(User).filter(User.email == data.email.strip()).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Bu e-posta adresi zaten kayıtlı!")

    # 2. Güvenlik: Şifreyi okunamaz karmaşık bir koda (hash) çeviriyoruz
    hashed_password = bcrypt.hashpw(
        data.password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    # 3. Kayıt: Yeni kullanıcıyı hazırlayıp PostgreSQL veritabanına yazıyoruz
    new_user = User(
        email=data.email.strip(),
        password_hash=hashed_password,
        role=data.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "mesaj": "Kullanıcı başarıyla oluşturuldu!",
        "id": new_user.id,
        "email": new_user.email,
        "rol": new_user.role
    }


# --- 2. GİRİŞ YAPMA (LOGIN) KAPISI ---
@router.post("/login")
def login(data: LoginRequest, db: Session = Depends(get_db)):
    # 1. Kontrol: Veritabanında bu e-posta adresine sahip biri var mı?
    user = db.query(User).filter(User.email == data.email.strip()).first()
    if not user:
        raise HTTPException(status_code=401, detail="E-posta veya şifre hatalı!")

    # 2. Kontrol: Girilen şifre ile veritabanındaki şifreli hal eşleşiyor mu?
    is_valid = bcrypt.checkpw(
        data.password.encode("utf-8"),
        user.password_hash.encode("utf-8")
    )
    if not is_valid:
        raise HTTPException(status_code=401, detail="E-posta veya şifre hatalı!")

    # 3. Yaka Kartı (JWT Token) Üretimi: 24 saat geçerli dijital kimlik hazırlıyoruz
    expire_time = datetime.now(timezone.utc) + timedelta(hours=24)
    token_payload = {
        "user_id": user.id,
        "email": user.email,
        "role": user.role,
        "exp": expire_time
    }
    token = jwt.encode(token_payload, SECRET_KEY, algorithm=ALGORITHM)

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": user.role
    }