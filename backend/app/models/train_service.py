from sqlalchemy import Column, Integer, String

from app.database import Base


class TrainService(Base):

    __tablename__ = "train_services"

    id = Column(Integer, primary_key=True)

    service_group = Column(String(100), nullable=False)

    service_name = Column(String(100), nullable=False)

    train_number = Column(String(20))