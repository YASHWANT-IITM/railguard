from sqlalchemy import Column, Integer, String, ForeignKey

from app.database import Base


class MenuSet(Base):

    __tablename__ = "menu_sets"

    id = Column(Integer, primary_key=True)

    menu_section_id = Column(
        Integer,
        ForeignKey("menu_sections.id"),
        nullable=False
    )

    set_number = Column(Integer, nullable=False)

    set_name = Column(String(50), nullable=False)