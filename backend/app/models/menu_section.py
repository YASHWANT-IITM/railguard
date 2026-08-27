from sqlalchemy import Column, Integer, String, ForeignKey

from app.database import Base


class MenuSection(Base):

    __tablename__ = "menu_sections"

    id = Column(Integer, primary_key=True)

    menu_option_id = Column(
        Integer,
        ForeignKey("menu_options.id"),
        nullable=False
    )

    section_name = Column(String(50), nullable=False)

    display_order = Column(Integer, nullable=False)