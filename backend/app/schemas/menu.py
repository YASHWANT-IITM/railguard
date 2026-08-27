from pydantic import BaseModel


class TrainServiceResponse(BaseModel):

    id: int

    service_group: str

    service_name: str

    train_number: str | None = None


class MenuProfileResponse(BaseModel):

    id: int

    train_service_id: int

    menu_name: str

    class_name: str | None = None

    is_late_running: bool


class MenuOptionResponse(BaseModel):

    id: int

    menu_profile_id: int

    option_name: str

    option_type: str


class MenuSectionResponse(BaseModel):

    id: int

    menu_option_id: int

    section_name: str

    display_order: int


class MenuSetResponse(BaseModel):

    id: int

    menu_section_id: int

    set_number: int

    set_name: str


class FoodItemResponse(BaseModel):

    id: int

    name: str

    category: str

    description: str | None = None

    is_vegetarian: bool | None = None


class MenuSetItemResponse(BaseModel):

    id: int

    menu_set_id: int

    food_item_id: int

    quantity: int