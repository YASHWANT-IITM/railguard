from sqlalchemy import Column, Integer, String, Boolean, ForeignKey

from app.database import Base


class MenuProfile(Base):

    __tablename__ = "menu_profiles"

    id = Column(Integer, primary_key=True)

    train_service_id = Column(
        Integer,
        ForeignKey("train_services.id"),
        nullable=False
    )

    menu_name = Column(String(150), nullable=False)

    class_name = Column(String(50))

    is_late_running = Column(Boolean, default=False)