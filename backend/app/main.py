from fastapi import FastAPI
from sqlalchemy import text

from app.database import engine

from app.routers.menu import router as menu_router


app = FastAPI(
    title="RailGuard API",
    description="Railway menu discovery and consumer experience API",
    version="1.0.0"
)


app.include_router(menu_router)


@app.get("/")
def home():

    return {
        "message": "RailGuard API is running"
    }


@app.get("/test-database")
def test_database():

    with engine.connect() as database_connection:

        database_result = database_connection.execute(
            text("SELECT 1")
        )

        result_value = database_result.scalar()

    return {
        "database": "connected",
        "result": result_value
    }