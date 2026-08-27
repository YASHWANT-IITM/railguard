from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_database_session

from app.models import (
    TrainService,
    MenuProfile,
    MenuOption,
    MenuSection,
    MenuSet,
    FoodItem,
    MenuSetItem
)

from app.schemas import (
    TrainServiceResponse,
    MenuProfileResponse,
    MenuOptionResponse,
    MenuSectionResponse,
    MenuSetResponse,
    FoodItemResponse
)


router = APIRouter(
    prefix="/menu",
    tags=["Menu"]
)


# ============================================================
# 1. GET ALL TRAIN SERVICES
# ============================================================

@router.get(
    "/train-services",
    response_model=list[TrainServiceResponse]
)
def get_train_services(
    database_session: Session = Depends(get_database_session)
):

    train_services = (
        database_session
        .query(TrainService)
        .order_by(TrainService.id)
        .all()
    )

    return train_services


# ============================================================
# 2. GET MENU PROFILES FOR A TRAIN
# ============================================================

@router.get(
    "/train-services/{train_service_id}/profiles",
    response_model=list[MenuProfileResponse]
)
def get_menu_profiles(
    train_service_id: int,
    database_session: Session = Depends(get_database_session)
):

    menu_profiles = (
        database_session
        .query(MenuProfile)
        .filter(
            MenuProfile.train_service_id == train_service_id
        )
        .order_by(MenuProfile.id)
        .all()
    )

    return menu_profiles


# ============================================================
# 3. GET MENU OPTIONS
# ============================================================

@router.get(
    "/profiles/{menu_profile_id}/options",
    response_model=list[MenuOptionResponse]
)
def get_menu_options(
    menu_profile_id: int,
    database_session: Session = Depends(get_database_session)
):

    menu_options = (
        database_session
        .query(MenuOption)
        .filter(
            MenuOption.menu_profile_id == menu_profile_id
        )
        .order_by(MenuOption.id)
        .all()
    )

    return menu_options


# ============================================================
# 4. GET MENU SECTIONS
# ============================================================

@router.get(
    "/options/{menu_option_id}/sections",
    response_model=list[MenuSectionResponse]
)
def get_menu_sections(
    menu_option_id: int,
    database_session: Session = Depends(get_database_session)
):

    menu_sections = (
        database_session
        .query(MenuSection)
        .filter(
            MenuSection.menu_option_id == menu_option_id
        )
        .order_by(MenuSection.display_order)
        .all()
    )

    return menu_sections


# ============================================================
# 5. GET SETS
# ============================================================

@router.get(
    "/sections/{menu_section_id}/sets",
    response_model=list[MenuSetResponse]
)
def get_menu_sets(
    menu_section_id: int,
    database_session: Session = Depends(get_database_session)
):

    menu_sets = (
        database_session
        .query(MenuSet)
        .filter(
            MenuSet.menu_section_id == menu_section_id
        )
        .order_by(MenuSet.set_number)
        .all()
    )

    return menu_sets


# ============================================================
# 6. GET FOOD ITEMS INSIDE A SET
# ============================================================

@router.get(
    "/sets/{menu_set_id}/items",
    response_model=list[FoodItemResponse]
)
def get_menu_set_items(
    menu_set_id: int,
    database_session: Session = Depends(get_database_session)
):

    food_items = (
        database_session
        .query(FoodItem)
        .join(
            MenuSetItem,
            MenuSetItem.food_item_id == FoodItem.id
        )
        .filter(
            MenuSetItem.menu_set_id == menu_set_id
        )
        .order_by(FoodItem.id)
        .all()
    )

    return food_items