export type RailMeal = {
  id: number;
  name: string;
  category: string;
  description: string;
  isVegetarian: boolean;
  price: number;
  rating: number;
  prepTime: string;
};

export type RailStop = {
  station: string;
  arrival: string;
  deliveryWindow: string;
  status: "Departed" | "Available" | "Next" | "Closed";
};

export type RailTrain = {
  id: number;
  number: string;
  name: string;
  route: string;
  pnr: string;
  coach: string;
  seat: string;
  eta: string;
  delay: string;
  stops: RailStop[];
  meals: RailMeal[];
};

export const railTrains: RailTrain[] = [
  {
    id: 1,
    number: "12951",
    name: "Mumbai Rajdhani Express",
    route: "Mumbai Central to New Delhi",
    pnr: "4527819364",
    coach: "B2",
    seat: "41",
    eta: "21:45",
    delay: "On time",
    stops: [
      {
        station: "Vadodara Jn",
        arrival: "19:10",
        deliveryWindow: "19:00 - 19:18",
        status: "Departed",
      },
      {
        station: "Ratlam Jn",
        arrival: "22:25",
        deliveryWindow: "22:10 - 22:35",
        status: "Available",
      },
      {
        station: "Kota Jn",
        arrival: "01:10",
        deliveryWindow: "00:55 - 01:18",
        status: "Next",
      },
      {
        station: "New Delhi",
        arrival: "08:35",
        deliveryWindow: "08:20 - 08:40",
        status: "Available",
      },
    ],
    meals: [
      {
        id: 101,
        name: "Veg Thali",
        category: "Lunch/Dinner",
        description: "Rice, dal, seasonal sabzi, 2 rotis, pickle and salad.",
        isVegetarian: true,
        price: 120,
        rating: 4.6,
        prepTime: "25 min",
      },
      {
        id: 102,
        name: "Paneer Rice Bowl",
        category: "Hot Meal",
        description: "Paneer masala with steamed rice and fresh onion salad.",
        isVegetarian: true,
        price: 150,
        rating: 4.7,
        prepTime: "20 min",
      },
      {
        id: 103,
        name: "Egg Biryani",
        category: "Dinner",
        description: "Spiced biryani rice with boiled egg, raita and pickle.",
        isVegetarian: false,
        price: 140,
        rating: 4.4,
        prepTime: "30 min",
      },
      {
        id: 104,
        name: "Masala Chai Combo",
        category: "Snack",
        description: "Tea with samosa and packaged water cup.",
        isVegetarian: true,
        price: 55,
        rating: 4.3,
        prepTime: "10 min",
      },
    ],
  },
  {
    id: 2,
    number: "12301",
    name: "Howrah Rajdhani Express",
    route: "Howrah to New Delhi",
    pnr: "6742190583",
    coach: "A1",
    seat: "18",
    eta: "23:55",
    delay: "12 min late",
    stops: [
      {
        station: "Dhanbad Jn",
        arrival: "20:35",
        deliveryWindow: "20:25 - 20:45",
        status: "Departed",
      },
      {
        station: "Gaya Jn",
        arrival: "22:40",
        deliveryWindow: "22:25 - 22:50",
        status: "Available",
      },
      {
        station: "Prayagraj Jn",
        arrival: "03:20",
        deliveryWindow: "03:05 - 03:28",
        status: "Next",
      },
      {
        station: "New Delhi",
        arrival: "10:05",
        deliveryWindow: "09:50 - 10:10",
        status: "Available",
      },
    ],
    meals: [
      {
        id: 201,
        name: "Bengali Veg Meal",
        category: "Regional",
        description: "Rice, dal, aloo posto, mixed veg and sweet.",
        isVegetarian: true,
        price: 135,
        rating: 4.5,
        prepTime: "25 min",
      },
      {
        id: 202,
        name: "Chicken Curry Rice",
        category: "Non Veg",
        description: "Chicken curry with rice, salad and pickle.",
        isVegetarian: false,
        price: 180,
        rating: 4.6,
        prepTime: "30 min",
      },
      {
        id: 203,
        name: "Masala Dosa",
        category: "Breakfast",
        description: "Crisp dosa with sambar and coconut chutney.",
        isVegetarian: true,
        price: 90,
        rating: 4.4,
        prepTime: "18 min",
      },
      {
        id: 204,
        name: "Cutlet Plate",
        category: "Snack",
        description: "Two veg cutlets with ketchup and tea.",
        isVegetarian: true,
        price: 75,
        rating: 4.2,
        prepTime: "12 min",
      },
    ],
  },
  {
    id: 3,
    number: "12002",
    name: "New Delhi Shatabdi",
    route: "Bhopal to New Delhi",
    pnr: "9081726451",
    coach: "C4",
    seat: "07",
    eta: "18:20",
    delay: "On time",
    stops: [
      {
        station: "Jhansi Jn",
        arrival: "15:05",
        deliveryWindow: "14:55 - 15:12",
        status: "Departed",
      },
      {
        station: "Gwalior",
        arrival: "16:15",
        deliveryWindow: "16:05 - 16:22",
        status: "Available",
      },
      {
        station: "Agra Cantt",
        arrival: "17:35",
        deliveryWindow: "17:25 - 17:42",
        status: "Next",
      },
      {
        station: "New Delhi",
        arrival: "20:00",
        deliveryWindow: "19:45 - 20:05",
        status: "Closed",
      },
    ],
    meals: [
      {
        id: 301,
        name: "Executive Snack Box",
        category: "Snack",
        description: "Sandwich, cutlet, juice and dessert cup.",
        isVegetarian: true,
        price: 160,
        rating: 4.5,
        prepTime: "15 min",
      },
      {
        id: 302,
        name: "Idli Sambar",
        category: "Breakfast",
        description: "Soft idlis with hot sambar and chutney.",
        isVegetarian: true,
        price: 80,
        rating: 4.3,
        prepTime: "12 min",
      },
      {
        id: 303,
        name: "Chicken Sandwich",
        category: "Snack",
        description: "Grilled chicken sandwich with mint dip.",
        isVegetarian: false,
        price: 130,
        rating: 4.2,
        prepTime: "15 min",
      },
      {
        id: 304,
        name: "Coffee Flask",
        category: "Beverage",
        description: "Fresh filter coffee for two servings.",
        isVegetarian: true,
        price: 70,
        rating: 4.1,
        prepTime: "8 min",
      },
    ],
  },
];

export const billItems = railTrains.flatMap((train) =>
  train.meals.map((meal) => ({
    mealName: meal.name,
    trainName: train.name,
    officialPrice: meal.price,
  })),
);
