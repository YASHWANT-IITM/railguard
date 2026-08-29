from pydantic import BaseModel
from typing import Optional, List


class TrainServiceResponse(BaseModel):
    id: int
    service_group: str
    service_name: str
    train_number: Optional[str] = None

    class Config:
        from_attributes = True


class MenuProfileResponse(BaseModel):
    id: int
    train_service_id: int
    menu_name: str
    class_name: Optional[str] = None
    is_late_running: bool

    class Config:
        from_attributes = True


class MenuOptionResponse(BaseModel):
    id: int
    menu_profile_id: int
    option_name: str
    option_type: str

    class Config:
        from_attributes = True


class MenuSectionResponse(BaseModel):
    id: int
    menu_option_id: int
    section_name: str
    display_order: int

    class Config:
        from_attributes = True


class MenuSetResponse(BaseModel):
    id: int
    menu_section_id: int
    set_number: int
    set_name: str

    class Config:
        from_attributes = True


class FoodItemResponse(BaseModel):
    id: int
    name: str
    category: str
    description: Optional[str] = None
    is_vegetarian: Optional[bool] = None

    class Config:
        from_attributes = True


class MenuSetItemResponse(BaseModel):
    id: int
    menu_set_id: int
    food_item_id: int
    quantity: int

    class Config:
        from_attributes = True


class MenuPriceResponse(BaseModel):
    id: int
    menu_profile_id: int
    food_item_id: int
    at_station_price: Optional[float] = None
    in_train_price: Optional[float] = None

    class Config:
        from_attributes = True


class FoodItemWithPrice(BaseModel):
    id: int
    name: str
    category: str
    description: Optional[str] = None
    is_vegetarian: Optional[bool] = True
    in_train_price: float
    at_station_price: float
    rating: float = 4.6
    prep_time: str = "20-30 min"


class StopInfo(BaseModel):
    station: str
    arrival: str
    delivery_window: str
    status: str


class TrainDetailWithMeals(BaseModel):
    id: int
    number: str
    name: str
    service_group: str
    route: str
    pnr: str
    coach: str
    seat: str
    eta: str
    delay: str
    stops: List[StopInfo]
    profiles: List[MenuProfileResponse]
    meals: List[FoodItemWithPrice]


class BillCheckItemResponse(BaseModel):
    id: int
    train_name: str
    meal_name: str
    category: str
    official_price: float
    at_station_price: float
    is_vegetarian: Optional[bool] = True