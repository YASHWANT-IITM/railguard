from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Dict, Any

from app.database import get_database_session
from app.models import (
    TrainService,
    MenuProfile,
    MenuOption,
    MenuSection,
    MenuSet,
    FoodItem,
    MenuSetItem,
    MenuPrice
)

from app.schemas.menu import (
    TrainServiceResponse,
    MenuProfileResponse,
    MenuOptionResponse,
    MenuSectionResponse,
    MenuSetResponse,
    FoodItemResponse,
    MenuPriceResponse,
    FoodItemWithPrice,
    TrainDetailWithMeals,
    BillCheckItemResponse,
    StopInfo
)


router = APIRouter(
    prefix="/menu",
    tags=["Menu"]
)

# Hardcoded train metadata for demo purposes
# TODO: Move this to database in future
TRAIN_META = {
    1: {  # Rajdhani
        "number": "12951",
        "route": "Mumbai Central to New Delhi",
        "pnr": "4527819364",
        "coach": "B2",
        "seat": "41",
        "eta": "21:45",
        "delay": "On time",
        "stops": [
            {"station": "Vadodara Jn", "arrival": "19:10", "delivery_window": "19:00 - 19:18", "status": "Departed"},
            {"station": "Ratlam Jn", "arrival": "22:25", "delivery_window": "22:10 - 22:35", "status": "Available"},
            {"station": "Kota Jn", "arrival": "01:10", "delivery_window": "00:55 - 01:18", "status": "Next"},
            {"station": "New Delhi", "arrival": "08:35", "delivery_window": "08:20 - 08:40", "status": "Available"},
        ]
    },
    2: {  # Shatabdi
        "number": "12002",
        "route": "New Delhi to Bhopal HabibGanj",
        "pnr": "6183920154",
        "coach": "C3",
        "seat": "18",
        "eta": "14:30",
        "delay": "10 min delay",
        "stops": [
            {"station": "Mathura Jn", "arrival": "07:20", "delivery_window": "07:10 - 07:25", "status": "Departed"},
            {"station": "Agra Cantt", "arrival": "07:55", "delivery_window": "07:45 - 08:05", "status": "Available"},
            {"station": "Gwalior Jn", "arrival": "09:25", "delivery_window": "09:15 - 09:35", "status": "Next"},
            {"station": "Jhansi Jn", "arrival": "10:45", "delivery_window": "10:35 - 10:55", "status": "Available"},
        ]
    },
    3: {  # Duronto
        "number": "12260",
        "route": "New Delhi to Sealdah",
        "pnr": "7849102431",
        "coach": "H1",
        "seat": "12",
        "eta": "12:40",
        "delay": "On time",
        "stops": [
            {"station": "Kanpur Central", "arrival": "00:30", "delivery_window": "00:20 - 00:40", "status": "Departed"},
            {"station": "Pt DD Upadhyaya", "arrival": "04:40", "delivery_window": "04:25 - 04:50", "status": "Available"},
            {"station": "Dhanbad Jn", "arrival": "08:45", "delivery_window": "08:35 - 08:55", "status": "Next"},
            {"station": "Sealdah", "arrival": "12:40", "delivery_window": "12:20 - 12:40", "status": "Available"},
        ]
    },
    4: {  # Gatiman
        "number": "12050",
        "route": "Hazrat Nizamuddin to Virangana Lakshmibai",
        "pnr": "5928174023",
        "coach": "E1",
        "seat": "24",
        "eta": "09:50",
        "delay": "On time",
        "stops": [
            {"station": "Agra Cantt", "arrival": "09:50", "delivery_window": "09:40 - 10:00", "status": "Available"},
            {"station": "Gwalior Jn", "arrival": "11:10", "delivery_window": "11:00 - 11:20", "status": "Next"},
            {"station": "Jhansi Jn", "arrival": "12:35", "delivery_window": "12:25 - 12:45", "status": "Available"},
        ]
    },
    5: {  # Tejas
        "number": "22119",
        "route": "Mumbai CSMT to Karmali",
        "pnr": "8301928475",
        "coach": "TC2",
        "seat": "31",
        "eta": "14:00",
        "delay": "On time",
        "stops": [
            {"station": "Panvel", "arrival": "06:25", "delivery_window": "06:15 - 06:30", "status": "Departed"},
            {"station": "Ratnagiri", "arrival": "10:40", "delivery_window": "10:30 - 10:50", "status": "Available"},
            {"station": "Kudal", "arrival": "12:45", "delivery_window": "12:35 - 12:55", "status": "Next"},
            {"station": "Karmali", "arrival": "14:00", "delivery_window": "13:45 - 14:05", "status": "Available"},
        ]
    },
    6: {  # Vande Bharat
        "number": "22436",
        "route": "New Delhi to Varanasi Jn",
        "pnr": "9482710365",
        "coach": "C5",
        "seat": "45",
        "eta": "14:00",
        "delay": "On time",
        "stops": [
            {"station": "Kanpur Central", "arrival": "10:10", "delivery_window": "10:00 - 10:18", "status": "Available"},
            {"station": "Prayagraj Jn", "arrival": "12:10", "delivery_window": "12:00 - 12:20", "status": "Next"},
            {"station": "Varanasi Jn", "arrival": "14:00", "delivery_window": "13:45 - 14:10", "status": "Available"},
        ]
    },
    7: {  # Humsafar
        "number": "12593",
        "route": "Gorakhpur to Anand Vihar",
        "pnr": "2847193658",
        "coach": "HA1",
        "seat": "28",
        "eta": "19:15",
        "delay": "5 min delay",
        "stops": [
            {"station": "Basti", "arrival": "08:20", "delivery_window": "08:10 - 08:28", "status": "Departed"},
            {"station": "Gonda Jn", "arrival": "10:35", "delivery_window": "10:20 - 10:45", "status": "Available"},
            {"station": "Lucknow", "arrival": "14:10", "delivery_window": "13:55 - 14:20", "status": "Next"},
            {"station": "Anand Vihar", "arrival": "19:15", "delivery_window": "19:00 - 19:25", "status": "Available"},
        ]
    },
    8: {  # Garib Rath
        "number": "12216",
        "route": "Bandra Terminus to Hazrat Nizamuddin",
        "pnr": "3952841067",
        "coach": "GR2",
        "seat": "15",
        "eta": "22:30",
        "delay": "On time",
        "stops": [
            {"station": "Surat", "arrival": "07:45", "delivery_window": "07:30 - 07:55", "status": "Departed"},
            {"station": "Vadodara", "arrival": "09:10", "delivery_window": "09:00 - 09:20", "status": "Available"},
            {"station": "Ratlam", "arrival": "13:25", "delivery_window": "13:10 - 13:35", "status": "Next"},
            {"station": "Kota", "arrival": "17:50", "delivery_window": "17:35 - 18:00", "status": "Available"},
        ]
    },
    9: {  # Superfast Express
        "number": "12430",
        "route": "Lucknow to New Delhi",
        "pnr": "6174829305",
        "coach": "S4",
        "seat": "52",
        "eta": "06:15",
        "delay": "15 min delay",
        "stops": [
            {"station": "Bareilly", "arrival": "22:40", "delivery_window": "22:25 - 22:50", "status": "Departed"},
            {"station": "Moradabad", "arrival": "01:15", "delivery_window": "01:00 - 01:25", "status": "Available"},
            {"station": "Ghaziabad", "arrival": "05:30", "delivery_window": "05:15 - 05:40", "status": "Next"},
            {"station": "New Delhi", "arrival": "06:15", "delivery_window": "06:00 - 06:25", "status": "Available"},
        ]
    },
    10: {  # Double Decker
        "number": "12281",
        "route": "Ahmedabad to Mumbai Central",
        "pnr": "8203946175",
        "coach": "DD1",
        "seat": "38",
        "eta": "13:35",
        "delay": "On time",
        "stops": [
            {"station": "Anand Jn", "arrival": "07:25", "delivery_window": "07:15 - 07:35", "status": "Departed"},
            {"station": "Vadodara", "arrival": "08:10", "delivery_window": "08:00 - 08:20", "status": "Available"},
            {"station": "Surat", "arrival": "10:45", "delivery_window": "10:30 - 10:55", "status": "Next"},
            {"station": "Mumbai Central", "arrival": "13:35", "delivery_window": "13:20 - 13:45", "status": "Available"},
        ]
    }
}


# ============================================================
# 1. GET ALL TRAIN SERVICES
# ============================================================

@router.get(
    "/train-services",
    response_model=List[TrainServiceResponse]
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
# 2. GET ALL TRAINS WITH FULL DETAILS & DATABASE MEALS
# ============================================================

@router.get(
    "/train-services-with-details",
    response_model=List[TrainDetailWithMeals]
)
def get_train_services_with_details(
    database_session: Session = Depends(get_database_session)
):
    train_services = (
        database_session
        .query(TrainService)
        .order_by(TrainService.id)
        .all()
    )

    results = []

    for ts in train_services:
        # Get profiles for this train
        profiles = (
            database_session
            .query(MenuProfile)
            .filter(MenuProfile.train_service_id == ts.id)
            .order_by(MenuProfile.id)
            .all()
        )

        profile_ids = [p.id for p in profiles]

        # Fetch food items with their prices
        price_rows = (
            database_session
            .query(FoodItem, MenuPrice)
            .join(MenuPrice, MenuPrice.food_item_id == FoodItem.id)
            .filter(MenuPrice.menu_profile_id.in_(profile_ids))
            .all()
        ) if profile_ids else []

        seen_food_ids = set()
        meals: List[FoodItemWithPrice] = []

        for food_item, price in price_rows:
            if food_item.id not in seen_food_ids:
                seen_food_ids.add(food_item.id)
                # Build food item with pricing info
                desc = food_item.description if food_item.description else f"Official IRCTC {food_item.category.lower()} offering"
                meals.append(FoodItemWithPrice(
                    id=food_item.id,
                    name=food_item.name,
                    category=food_item.category,
                    description=desc,
                    is_vegetarian=food_item.is_vegetarian if food_item.is_vegetarian is not None else True,
                    in_train_price=float(price.in_train_price or price.at_station_price or 100),
                    at_station_price=float(price.at_station_price or price.in_train_price or 100),
                    rating=4.5 + ((food_item.id % 5) * 0.1),  # Generate some variance
                    prep_time="20-30 min"
                ))

        # Get metadata or use defaults
        meta = TRAIN_META.get(ts.id, {
            "number": ts.train_number or f"1200{ts.id}",
            "route": f"{ts.service_name} Route",
            "pnr": f"45278193{ts.id:02d}",
            "coach": "B1", "seat": "22", "eta": "18:00", "delay": "On time",
            "stops": [
                {"station": "Origin Station", "arrival": "10:00", "delivery_window": "09:50 - 10:10", "status": "Departed"},
                {"station": "Junction Station", "arrival": "14:30", "delivery_window": "14:15 - 14:40", "status": "Available"},
                {"station": "Destination", "arrival": "18:00", "delivery_window": "17:45 - 18:05", "status": "Next"},
            ]
        })

        results.append(
            TrainDetailWithMeals(
                id=ts.id,
                number=meta["number"],
                name=f"{ts.service_name} Express" if "Express" not in ts.service_name else ts.service_name,
                service_group=ts.service_group,
                route=meta["route"],
                pnr=meta["pnr"],
                coach=meta["coach"],
                seat=meta["seat"],
                eta=meta["eta"],
                delay=meta["delay"],
                stops=[StopInfo(**s) for s in meta["stops"]],
                profiles=[MenuProfileResponse.model_validate(p) for p in profiles],
                meals=meals
            )
        )

    return results


# ============================================================
# 3. GET BILL CHECK OFFICIAL ITEMS FROM DATABASE
# ============================================================

@router.get(
    "/bill-check-items",
    response_model=List[BillCheckItemResponse]
)
def get_bill_check_items(
    database_session: Session = Depends(get_database_session)
):
    results_query = (
        database_session
        .query(TrainService, MenuProfile, FoodItem, MenuPrice)
        .join(MenuProfile, MenuProfile.train_service_id == TrainService.id)
        .join(MenuPrice, MenuPrice.menu_profile_id == MenuProfile.id)
        .join(FoodItem, FoodItem.id == MenuPrice.food_item_id)
        .order_by(TrainService.id, FoodItem.id)
        .all()
    )

    # Build unique list of items
    seen = set()
    items = []

    for ts, profile, food_item, price in results_query:
        key = (ts.service_name, food_item.name)
        if key not in seen:
            seen.add(key)
            items.append(
                BillCheckItemResponse(
                    id=price.id,
                    train_name=f"{ts.service_name} ({profile.menu_name})",
                    meal_name=food_item.name,
                    category=food_item.category,
                    official_price=float(price.in_train_price or price.at_station_price or 0),
                    at_station_price=float(price.at_station_price or price.in_train_price or 0),
                    is_vegetarian=food_item.is_vegetarian if food_item.is_vegetarian is not None else True
                )
            )

    return items


# ============================================================
# 4. GET MENU PROFILES FOR A TRAIN
# ============================================================

@router.get(
    "/train-services/{train_service_id}/profiles",
    response_model=List[MenuProfileResponse]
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
# 5. GET FOOD ITEMS WITH PRICES FOR A PROFILE
# ============================================================

@router.get(
    "/profiles/{menu_profile_id}/items",
    response_model=List[FoodItemWithPrice]
)
def get_profile_items(
    menu_profile_id: int,
    database_session: Session = Depends(get_database_session)
):
    rows = (
        database_session
        .query(FoodItem, MenuPrice)
        .join(MenuPrice, MenuPrice.food_item_id == FoodItem.id)
        .filter(MenuPrice.menu_profile_id == menu_profile_id)
        .order_by(FoodItem.id)
        .all()
    )

    items = []
    for food_item, price in rows:
        desc = food_item.description or f"Official {food_item.category} item"
        items.append(FoodItemWithPrice(
            id=food_item.id,
            name=food_item.name,
            category=food_item.category,
            description=desc,
            is_vegetarian=food_item.is_vegetarian if food_item.is_vegetarian is not None else True,
            in_train_price=float(price.in_train_price or 0),
            at_station_price=float(price.at_station_price or 0),
            rating=4.6,
            prep_time="20-30 min"
        ))

    return items


# ============================================================
# 6. GET MENU OPTIONS
# ============================================================

@router.get(
    "/profiles/{menu_profile_id}/options",
    response_model=List[MenuOptionResponse]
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
# 7. GET MENU SECTIONS
# ============================================================

@router.get(
    "/options/{menu_option_id}/sections",
    response_model=List[MenuSectionResponse]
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
# 8. GET SETS
# ============================================================

@router.get(
    "/sections/{menu_section_id}/sets",
    response_model=List[MenuSetResponse]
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
# 9. GET FOOD ITEMS INSIDE A SET
# ============================================================

@router.get(
    "/sets/{menu_set_id}/items",
    response_model=List[FoodItemResponse]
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