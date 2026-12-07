from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.routes.health import router as health_router
from app.routes.db import router as db_router
from app.routes.products import router as products_router
from app.routes.orders import router as orders_router

from app.core.config import settings
import app.models

app = FastAPI(
    title="StoreKit Core API",
    version="0.1.0",
)

ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    settings.frontend_url.rstrip("/"),
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

static_dir = Path(__file__).resolve().parents[1] / "static"
app.mount("/static", StaticFiles(directory=static_dir), name="static")

app.include_router(health_router)
app.include_router(db_router)
app.include_router(products_router)
app.include_router(orders_router)


@app.get("/")
def root():
    return {"message": "StoreKit Core API online"}