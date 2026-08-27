from sqlalchemy import Column, Integer, String, Text, Boolean

from app.database import Base


class FoodItem(Base):

    __tablename__ = "food_items"

    id = Column(Integer, primary_key=True)

    name = Column(String(200), nullable=False)

    category = Column(String(50), nullable=False)

    description = Column(Text)

    is_vegetarian = Column(Boolean)