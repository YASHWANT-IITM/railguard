from sqlalchemy import Column, Integer, ForeignKey

from app.database import Base


class MenuSetItem(Base):

    __tablename__ = "menu_set_items"

    id = Column(Integer, primary_key=True)

    menu_set_id = Column(
        Integer,
        ForeignKey("menu_sets.id"),
        nullable=False
    )

    food_item_id = Column(
        Integer,
        ForeignKey("food_items.id"),
        nullable=False
    )

    quantity = Column(Integer, default=1)