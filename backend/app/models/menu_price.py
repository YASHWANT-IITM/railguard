from sqlalchemy import Column, Integer, Numeric, ForeignKey
from app.database import Base


class MenuPrice(Base):
    __tablename__ = "menu_prices"

    id = Column(Integer, primary_key=True)
    menu_profile_id = Column(Integer, ForeignKey("menu_profiles.id"), nullable=False)
    food_item_id = Column(Integer, ForeignKey("food_items.id"), nullable=False)
    at_station_price = Column(Numeric(10, 2), nullable=True)
    in_train_price = Column(Numeric(10, 2), nullable=True)
