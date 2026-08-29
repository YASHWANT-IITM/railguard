from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from app.database import engine
from app.routers.menu import router as menu_router

app = FastAPI(
    title="RailGuard Companion API",
    description="Indian Railways Passenger Companion & Official Tariff Verification API",
    version="1.0.0",
)

# CORS setup for local dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # TODO: restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(menu_router)


@app.get("/")
def home():

    return {"message": "RailGuard API is running"}


@app.get("/test-database")
def test_database():

    with engine.connect() as database_connection:

        database_result = database_connection.execute(text("SELECT 1"))

        result_value = database_result.scalar()

    return {"database": "connected", "result": result_value}
