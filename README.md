# 🚂 RailGuard - Indian Railways Passenger Companion

**Your travel companion for transparent food ordering and fair pricing on Indian trains**

> Built to solve real problems faced by railway passengers - overcharging, lack of transparency, and inconvenient food delivery timing.

---

## 💡 The Problem

Every day, millions of train passengers face serious issues with onboard food:

### **Onboard Pantry Crisis (Primary Focus)**
- **6,948 complaints** in 10 months (Apr 2023 - Feb 2024) - a 500% increase
- **Hygiene violations**: Food stored on floors, cockroaches in pantry cars
- **Stale/recycled food**: Unsold food reused, some marked "unfit for consumption"
- **Systematic overcharging**: ₹70 charged for ₹50 items with no accountability
- **No transparency**: Passengers don't know official prices, can't verify bills

### **Station Food Issues (Secondary)**
- 115 of 131 base kitchens outside railway premises
- Unauthorized vendors with no quality control
- Expired ingredients in canteens

**The core problem:** No way for passengers to verify official pantry car prices or hold vendors accountable.

## ✨ Our Solution

RailGuard provides:

1. **📋 Official IRCTC Pantry Menu Rates** - Browse actual approved prices for onboard food
2. **🛡️ Bill Verification Tool** - Instantly check if pantry staff overcharged you
3. **📊 Price Transparency** - See official vs charged amount in real-time
4. **📱 Complaint Ready** - Screenshot proof for railway consumer forum

---

## 🎯 Key Features

### 🍽️ Official Menu Browser
- **10 major trains** with complete menus (Rajdhani, Shatabdi, Duronto, Vande Bharat, etc.)
- **132+ food items** from live database with real IRCTC pricing
- **Dual-source ordering:** Choose between Onboard Pantry or Station Vendor
- **Real-time pricing:** Pantry vs Station prices (station typically 10-20% cheaper)
- Filter by category: Breakfast, Lunch, Dinner, Snacks, Beverages
- Clear veg/non-veg marking for dietary preferences

### 💰 Bill Verification Tool (Core Feature)
**The main weapon against overcharging:**
- **132+ items** from live database with official IRCTC rates
- Select from real menu items across all trains
- **Dual-source verification:** Check bills from Pantry OR Station vendors
- Enter quantity and charged amount
- **Instant detection:** Red alert for overcharging, green for fair pricing
- See exact overcharge amount (e.g., "₹30 Overcharged")
- Screenshot-ready proof for railway complaints

**Example:**
- Veg Meal (Casserole): Official ₹200 (Pantry) / ₹180 (Station)
- Chicken Curry with Rice: Official ₹240 (Pantry) / ₹220 (Station)
- If charged ₹280 → App shows "₹40 Overcharged" with red alert

### 📊 Dynamic Price Comparison
- **Pantry prices:** Standard onboard rates (₹5-₹240 range)
- **Station prices:** Delivery at station stops (typically 10-20% lower)
- Real-time toggle between sources
- Cart automatically recalculates on source change
- Transparent pricing for informed decisions

### 🎫 Live Database Integration
- **132 items** loaded from PostgreSQL database
- Real IRCTC approved menu prices
- Auto-fallback to demo data if database unavailable
- "Live DB" indicator shows connection status
- Train-specific metadata (PNR, coach, seat, ETA, stops)

---

## 🛠️ Tech Stack

**Frontend**
- React 18 with TypeScript
- Tailwind CSS for styling
- Framer Motion for smooth animations
- react-hot-toast for notifications
- Vite as build tool

**Backend**
- FastAPI (Python 3.10+)
- SQLAlchemy ORM
- PostgreSQL database (Neon serverless)
- Pydantic schemas for data validation

**Database**
- 132+ food items with dual pricing (pantry/station)
- 10 major train services with metadata
- Menu profiles and categorization
- Real IRCTC approved rates

**Features**
- Live database connection with fallback
- Auto-detection of DB status with toast notifications
- Dual-source pricing (Pantry vs Station)
- Mobile-responsive design
- Real-time price calculations

---

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+
- pnpm (or npm)

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL

# Run the server
uvicorn app.main:app --reload --port 8000
```

Backend will be available at `http://localhost:8000`

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
pnpm install

# Create environment file
echo "VITE_API_URL=http://localhost:8000" > .env

# Start dev server
pnpm run dev
```

Frontend will be available at `http://localhost:5173`

---

## 📸 Screenshots

### Home Page
Shows available trains with meal counts and live database connection status.

### Menu Page
Browse official menus, filter by category, add items to cart with quantity selector.

### Bill Check
Instant verification tool - enter what you were charged and see the difference from official rates.

---

## 🎯 Hackathon Impact

**Problem Scale**: 
- 25+ million daily railway passengers in India
- 6,948 food complaints in 10 months (500% increase)
- Systematic overcharging with zero accountability
- Both pantry AND station vendors involved in fraud

**Target Users**: 
- Passengers traveling on long-distance trains with pantry service
- Anyone ordering food from station vendors during stops
- Families concerned about food hygiene and pricing
- First-time travelers unfamiliar with official rates
- Anyone who has been overcharged or served poor quality food

**Real-world Impact**:
- **Prevents overcharging** through instant price verification (132+ items)
- **Dual-source protection** - covers both pantry and station vendors
- **Enables accountability** - screenshot proof for complaints
- **Deters fraud** - vendors know passengers can verify instantly
- **Protects vulnerable travelers** - elderly, solo travelers, students
- **Builds trust** in railway catering services

**Immediate Use Cases**:
1. **Pantry verification:** Staff charges ₹280 for Chicken Curry → App shows official ₹240 → ₹40 overcharge detected
2. **Station vendor check:** Before ordering at station stop, see official station rates (typically 10-20% cheaper)
3. **Source comparison:** Compare pantry ₹200 vs station ₹180 for same Veg Meal
4. **Complaint filing:** Screenshot the overcharge proof with train details
5. **Pre-order planning:** Check official menu before pantry staff arrives

**Data-Driven Solution**:
- Live database with 132+ official IRCTC items
- Real pricing from approved railway menus
- 10 major train categories covered
- Both pantry and station pricing available

---

## 🔮 Future Enhancements

- [x] **Report Overcharge** - File complaint with bill photo upload
- [x] **Upload Bill** - Auto-analyze bill photo for overcharging
- [x] **Complaint Status** - Track complaint progress with timeline
- [ ] **Real-time Complaint Filing** - Direct integration with IRCTC consumer portal
- [ ] **Photo Upload** - Compare food received vs menu images
- [ ] **Pantry Staff ID Verification** - Track which staff member served
- [ ] **Hygiene Ratings** - User-reported cleanliness scores per train
- [ ] **Community Reports** - See recent complaints on your train
- [ ] **Multi-language Support** - Hindi, Tamil, Bengali, Telugu, etc.
- [ ] **Offline PWA Mode** - Work without internet during travel
- [ ] **Push Notifications** - Alert when your train has high complaint rate
- [ ] **Integration with Railways App** - One-click bill verification from IRCTC app
- [ ] **Vendor Blacklist** - Track repeat offenders across trains

---

## 🤝 Contributing

Found a bug or have a feature idea? Feel free to open an issue!

---

## 📄 License

MIT License - feel free to use this project for learning or building upon it.

---

## 👨‍💻 Built By

Created during Build what moves India 2026 with for Indian railway passengers.

**Note**: This is a prototype/demo project. For actual food orders on trains, please use the official IRCTC e-catering services.

---

## 🤔 How is RailGuard Different from IRCTC eCatering?

**IRCTC eCatering** (Food on Track app):
- Purpose: Pre-order station delivery
- Requires: Advance payment
- Problems: Fake portals, poor refunds, 1.9/5 rating
- Use case: Planning ahead

**RailGuard** (This project):
- Purpose: **Bill verification & fraud prevention**
- Requires: **Nothing - just check prices**
- Solves: Onboard pantry overcharging
- Use case: **When you've already ordered from pantry**

### Real-World Difference:

**IRCTC eCatering:** "I want to order food for my journey"  
**RailGuard:** "Pantry staff just charged me ₹180 - is that correct?"

We're **not replacing** IRCTC eCatering - we're solving a different problem that their app doesn't address: **real-time bill verification and overcharge detection** for onboard pantry services.
