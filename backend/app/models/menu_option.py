from sqlalchemy import Column, Integer, String, ForeignKey

from app.database import Base


class MenuOption(Base):

    __tablename__ = "menu_options"

    id = Column(Integer, primary_key=True)

    menu_profile_id = Column(
        Integer,
        ForeignKey("menu_profiles.id"),
        nullable=False
    )

    option_name = Column(String(100), nullable=False)

    option_type = Column(String(30), nullable=False)