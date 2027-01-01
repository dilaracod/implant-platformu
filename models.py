from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    role = Column(String)  # Admin, Hekim, Öğrenci, Hasta

class Patient(Base):
    __tablename__ = "patients"
    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String)
    age = Column(Integer)
    bone_type = Column(String)  # D1, D2, D3, D4
    smoking = Column(Boolean)

class Implant(Base):
    __tablename__ = "implants"
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    implant_size = Column(String)
    risk_score = Column(Integer)
class ViewedImplant(Base):
    __tablename__ = "viewed_implants"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    implant_id = Column(Integer)