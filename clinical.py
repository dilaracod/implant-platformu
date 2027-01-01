import json
import urllib.request
import urllib.error
from typing import Optional, List, Dict
from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from pydantic import BaseModel
import jwt
from database import SessionLocal
import models
import auth
import karar_motoru

router = APIRouter(prefix="/klinik", tags=["Klinik Karar Destek (Hasta & İmplant)"])
security = HTTPBearer()

SECRET_KEY = getattr(auth, "SECRET_KEY", "implant-kds-cok-gizli-anahtar")
ALGORITHM = getattr(auth, "ALGORITHM", "HS256")
GEMINI_API_KEY = "BURAYA_AI_STUDIO_ANAHTARINIZI_YAZIN"


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except Exception:
        raise HTTPException(status_code=401, detail="Geçersiz veya süresi dolmuş token")


def require_admin(current_user: dict = Depends(get_current_user)):
    if current_user.get("role") != "Admin":
        raise HTTPException(status_code=403, detail="Bu işlem sadece Proje Yöneticisi (Admin) yetkisine açıktır.")
    return current_user


class KDMAnalysisRequest(BaseModel):
    full_name: str
    yas: int
    cinsiyet: str = "BELIRTILMEDI"
    kemik_tipi: str          # D1, D2, D3, D4
    sigara_durumu: str       # YOK, AZ, YOGUN
    diyabet_durumu: str      # YOK, KONTROLLU, KONTROLSUZ
    agiz_hijyeni: str        # IYI, ORTA, YETERSIZ
    kemik_genisligi_mm: float
    kemik_yuksekligi_mm: float
    keyif_verici: bool = False
    alkol: bool = False
    hipertansiyon: bool = False
    kanser_gecmisi: bool = False
    kemoterapi: bool = False
    kemoterapi_yil_once: Optional[float] = None
    kemoterapi_bolge: Optional[str] = ""
    radyoterapi: bool = False
    radyoterapi_yil_once: Optional[float] = None
    radyoterapi_bolge: Optional[str] = ""
    osteoporoz: bool = False
    osteoporoz_ilac_yil: Optional[float] = None
    ilaclar: List[str] = []


class AIChatRequest(BaseModel):
    message: str
    lang: str = "tr"
    kdm_context: Optional[Dict] = None
    history: Optional[List[Dict[str, str]]] = []


@router.get("/patients")
def list_patients(
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    return db.query(models.Patient).all()


@router.get("/patients/{patient_id}/implants")
def get_patient_implants(
    patient_id: int,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    patient = db.query(models.Patient).filter(models.Patient.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Hasta bulunamadı")
    return db.query(models.Implant).filter(models.Implant.patient_id == patient_id).all()


@router.delete("/patients/{patient_id}")
def delete_patient(
    patient_id: int,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    if current_user.get("role") not in ["Admin", "Hekim"]:
        raise HTTPException(status_code=403, detail="Silme yetkiniz yok")
    patient = db.query(models.Patient).filter(models.Patient.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Hasta bulunamadı")

    db.query(models.Implant).filter(models.Implant.patient_id == patient_id).delete()
    db.delete(patient)
    db.commit()
    return {"mesaj": "Hasta ve bağlı implant kayıtları silindi"}


@router.post("/kdm/analyze")
def run_kdm_analysis(
    req: KDMAnalysisRequest,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    if req.osteoporoz and req.osteoporoz_ilac_yil is None:
        raise HTTPException(
            status_code=400,
            detail="Osteoporoz (kemik erimesi) işaretlendiği için kaç yıldır ilaç kullanıldığını girmeniz zorunludur."
        )
    if req.kemoterapi and (req.kemoterapi_yil_once is None or not (req.kemoterapi_bolge or "").strip()):
        raise HTTPException(
            status_code=400,
            detail="Kemoterapi işaretlendiği için kaç yıl önce ve vücudun neresinde işlem gördüğünü girmeniz zorunludur."
        )
    if req.radyoterapi and (req.radyoterapi_yil_once is None or not (req.radyoterapi_bolge or "").strip()):
        raise HTTPException(
            status_code=400,
            detail="Radyoterapi işaretlendiği için kaç yıl önce ve vücudun neresinde işlem gördüğünü girmeniz zorunludur."
        )

    sonuc = karar_motoru.karar_destek_analizi(
        yas=req.yas,
        cinsiyet=req.cinsiyet.upper(),
        kemik_tipi=req.kemik_tipi.upper(),
        sigara_durumu=req.sigara_durumu.upper(),
        diyabet_durumu=req.diyabet_durumu.upper(),
        agiz_hijyeni=req.agiz_hijyeni.upper(),
        kemik_genisligi_mm=req.kemik_genisligi_mm,
        kemik_yuksekligi_mm=req.kemik_yuksekligi_mm,
        keyif_verici=req.keyif_verici,
        alkol=req.alkol,
        hipertansiyon=req.hipertansiyon,
        kanser_gecmisi=req.kanser_gecmisi,
        kemoterapi=req.kemoterapi,
        kemoterapi_yil_once=req.kemoterapi_yil_once,
        kemoterapi_bolge=req.kemoterapi_bolge or "",
        radyoterapi=req.radyoterapi,
        radyoterapi_yil_once=req.radyoterapi_yil_once,
        radyoterapi_bolge=req.radyoterapi_bolge or "",
        osteoporoz=req.osteoporoz,
        osteoporoz_ilac_yil=req.osteoporoz_ilac_yil,
        ilaclar=req.ilaclar
    )

    if sonuc.get("klinik_karar") == "HATALI_VERI":
        raise HTTPException(status_code=400, detail=sonuc["klinik_uyarilar"][0])

    kayit_durumu = "Sadece Önizleme (Veritabanına kaydedilmedi)"
    if current_user.get("role") in ["Admin", "Hekim", "Öğrenci", "Hasta"]:
        new_patient = models.Patient(
            full_name=req.full_name,
            age=req.yas,
            bone_type=req.kemik_tipi.upper(),
            smoking=(req.sigara_durumu.upper() != "YOK")
        )
        db.add(new_patient)
        db.commit()
        db.refresh(new_patient)

        implant_bilgi = sonuc["implant_onerisi"].get("implant") or sonuc["implant_onerisi"].get("durum", "ERTELENDI")
        new_implant = models.Implant(
            patient_id=new_patient.id,
            implant_size=str(implant_bilgi)[:50],
            risk_score=int(sonuc["risk_puani"] or 0)
        )
        db.add(new_implant)
        db.commit()
        kayit_durumu = f"Hasta #{new_patient.id} ({req.full_name}) PostgreSQL veritabanına kaydedildi"

    return {
        "hasta_adi": req.full_name,
        "cinsiyet": req.cinsiyet,
        "kayit_durumu": kayit_durumu,
        **sonuc
    }


@router.get("/stats")
def get_clinic_stats(
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    total_patients = db.query(models.Patient).count()
    implants = db.query(models.Implant).all()
    total_implants = len(implants)
    scores = [getattr(i, "risk_score", 0) for i in implants]
    avg_risk = round(sum(scores) / total_implants, 1) if total_implants > 0 else 0
    high_risk_count = sum(1 for s in scores if s >= 7)
    return {
        "toplam_hasta": total_patients,
        "toplam_analiz": total_implants,
        "ortalama_risk_skoru": avg_risk,
        "yuksek_riskli_vaka": high_risk_count
    }


# ==========================================
# YÖNETİCİ PANELİ (ADMIN DASHBOARD) ENDPOINTLERİ
# ==========================================

@router.get("/admin/overview")
def get_admin_overview(
    db: Session = Depends(get_db),
    admin_user: dict = Depends(require_admin)
):
    patients = db.query(models.Patient).order_by(models.Patient.id.desc()).all()
    implants = db.query(models.Implant).all()
    users = db.query(models.User).order_by(models.User.id.desc()).all() if hasattr(models, "User") else []

    implant_map = {}
    for imp in implants:
        implant_map.setdefault(imp.patient_id, []).append({
            "id": imp.id,
            "implant_size": getattr(imp, "implant_size", "-"),
            "risk_score": getattr(imp, "risk_score", 0)
        })

    hasta_listesi = []
    for p in patients:
        p_implants = implant_map.get(p.id, [])
        son_implant = p_implants[-1] if p_implants else {"implant_size": "Kayıt Yok", "risk_score": 0}
        hasta_listesi.append({
            "id": p.id,
            "full_name": getattr(p, "full_name", "-"),
            "age": getattr(p, "age", "-"),
            "bone_type": getattr(p, "bone_type", "-"),
            "smoking": getattr(p, "smoking", False),
            "implant_size": son_implant["implant_size"],
            "risk_score": son_implant["risk_score"]
        })

    kullanici_listesi = []
    for u in users:
        kullanici_listesi.append({
            "id": u.id,
            "full_name": getattr(u, "full_name", getattr(u, "name", "-")),
            "email": getattr(u, "email", "-"),
            "role": getattr(u, "role", "-")
        })

    scores = [getattr(i, "risk_score", 0) for i in implants]
    avg_risk = round(sum(scores) / len(scores), 1) if scores else 0
    high_risk_count = sum(1 for s in scores if s >= 8)

    return {
        "istatistikler": {
            "toplam_hasta": len(patients),
            "toplam_analiz": len(implants),
            "ortalama_risk": avg_risk,
            "yuksek_riskli": high_risk_count,
            "toplam_kullanici": len(kullanici_listesi)
        },
        "hastalar": hasta_listesi,
        "kullanicilar": kullanici_listesi
    }


@router.delete("/admin/users/{user_id}")
def delete_system_user(
    user_id: int,
    db: Session = Depends(get_db),
    admin_user: dict = Depends(require_admin)
):
    if not hasattr(models, "User"):
        raise HTTPException(status_code=400, detail="Kullanıcı tablosu bulunamadı.")
    target_user = db.query(models.User).filter(models.User.id == user_id).first()
    if not target_user:
        raise HTTPException(status_code=404, detail="Kullanıcı bulunamadı.")
    if getattr(target_user, "email", "") == admin_user.get("email"):
        raise HTTPException(status_code=400, detail="Kendi aktif yönetici hesabınızı buradan silemezsiniz.")

    db.delete(target_user)
    db.commit()
    return {"mesaj": "Kullanıcı sistemden silindi."}


@router.post("/ai/ask")
def ask_implant_ai(
    req: AIChatRequest,
    current_user: dict = Depends(get_current_user)
):
    if not GEMINI_API_KEY or "BURAYA_" in GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="Backend sunucusunda Gemini API anahtarı tanımlanmamış.")

    user_role = current_user.get("role", "Kullanıcı")

    system_instruction = (
        f"Sen 'İmplantWise' Dental İmplant Eğitim ve Karar Destek Platformunun uzman yapay zeka asistanısın. "
        f"Şu an seninle konuşan kişinin sistemdeki rolü: '{user_role}'. "
        f"Dil tercihi: {'Türkçe' if req.lang == 'tr' else 'İngilizce'}. "
        f"Kurallar:\n"
        f"1. Kullanıcının rolüne göre üslup seç: 'Hekim' veya 'Öğrenci' ise ITI (International Team for Implantology) "
        f"terminolojisi (D1-D4 kemik yoğunluğu, primer stabilite, osseointegrasyon, HbA1c, MRONJ, ORN, abutment seçimi) kullan; "
        f"'Hasta' ise sade, anlaşılır ve güven verici bir dil kullan.\n"
        f"2. Kesin tıbbi teşhis koyma; önerilerinin klinik karar destek ve eğitim amaçlı olduğunu vurgula.\n"
        f"3. Yanıtlarını gereksiz uzatmadan, maddeler halinde ve net ver."
    )

    if req.kdm_context:
        system_instruction += (
            f"\n\n[AKTİF HASTA KDM ANALİZ VERİSİ]: "
            f"{json.dumps(req.kdm_context, ensure_ascii=False)}"
        )

    contents = []
    for msg in (req.history or [])[-6:]:
        role_name = "user" if msg.get("sender") == "user" else "model"
        contents.append({"role": role_name, "parts": [{"text": msg.get("text", "")}]})

    contents.append({"role": "user", "parts": [{"text": req.message}]})

    payload = {
        "system_instruction": {"parts": [{"text": system_instruction}]},
        "contents": contents,
        "generationConfig": {
            "temperature": 0.4,
            "maxOutputTokens": 800
        }
    }

    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}"
    request_obj = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST"
    )

    try:
        with urllib.request.urlopen(request_obj, timeout=20) as response:
            result = json.loads(response.read().decode("utf-8"))
            reply_text = result["candidates"][0]["content"]["parts"][0]["text"]
            return {"reply": reply_text}
    except urllib.error.HTTPError as e:
        error_body = e.read().decode("utf-8", errors="ignore")
        raise HTTPException(status_code=502, detail=f"Gemini API Hatası ({e.code}): {error_body}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Yapay zeka bağlantı hatası: {str(e)}")
    from pydantic import BaseModel
from models import ViewedImplant

class ViewedImplantCreate(BaseModel):
    user_id: int
    implant_id: int

@router.post("/viewed-implants")
def save_viewed_implant(item: ViewedImplantCreate, db: Session = Depends(get_db)):
    kayit = ViewedImplant(user_id=item.user_id, implant_id=item.implant_id)
    db.add(kayit)
    db.commit()
    db.refresh(kayit)
    return {"status": "ok", "id": kayit.id}

@router.get("/viewed-implants/{user_id}")
def get_viewed_implants(user_id: int, db: Session = Depends(get_db)):
    kayitlar = db.query(ViewedImplant).filter(ViewedImplant.user_id == user_id).order_by(ViewedImplant.id.desc()).all()
    return kayitlar