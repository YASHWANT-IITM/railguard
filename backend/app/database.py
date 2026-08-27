from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base


DATABASE_URL = "postgresql+psycopg2://postgres:**106072mtiipy**@localhost:5432/railguard"


engine = create_engine(DATABASE_URL)


SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


Base = declarative_base()


def get_database_session():
    database_session = SessionLocal()

    try:
        yield database_session

    finally:
        database_session.close()