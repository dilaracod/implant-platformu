from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from database import engine, Base
import auth
import clinical

Base.metadata.create_all(bind=engine)

app = FastAPI(title="İmplant Karar Destek Sistemi API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(clinical.router)
app.include_router(auth.router)

# Tüm HTML, CSS ve JS dosyalarını (index.html, login.html vb.) doğrudan kök dizinden sunar
app.mount("/", StaticFiles(directory=".", html=True), name="static")