from fastapi import FastAPI, APIRouter, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, time


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class Station(BaseModel):
    code: str
    name: str
    arrival_time: Optional[str] = None
    departure_time: Optional[str] = None
    day: int = 1

class TrainClass(BaseModel):
    name: str
    code: str
    available_seats: int
    price: float

class Train(BaseModel):
    id: str
    train_number: str
    train_name: str
    source: str
    destination: str
    departure_time: str
    arrival_time: str
    duration: str
    days: List[str]
    classes: List[TrainClass]
    route: List[Station]

class HolidayPackage(BaseModel):
    id: str
    destination: str
    description: str
    duration: str
    price: str
    image: str

class BookingRequest(BaseModel):
    train_id: str
    passenger_name: str
    age: int
    gender: str
    class_code: str
    seat_number: str
    from_station: str
    to_station: str
    journey_date: str

class BookingResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    booking_id: str
    pnr: str
    status: str
    train_number: str
    train_name: str
    passenger_name: str
    class_code: str
    seat_number: str
    from_station: str
    to_station: str
    journey_date: str
    booking_time: str

# Static train data
TRAINS_DATA = [
    Train(
        id="1",
        train_number="12301",
        train_name="Howrah Rajdhani Express",
        source="New Delhi",
        destination="Howrah",
        departure_time="17:00",
        arrival_time="09:55",
        duration="16h 55m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="1st AC", code="1A", available_seats=45, price=3500),
            TrainClass(name="2nd AC", code="2A", available_seats=82, price=2300),
            TrainClass(name="3rd AC", code="3A", available_seats=120, price=1600)
        ],
        route=[
            Station(code="NDLS", name="New Delhi", departure_time="17:00", day=1),
            Station(code="CNB", name="Kanpur Central", arrival_time="23:10", departure_time="23:15", day=1),
            Station(code="ALD", name="Allahabad", arrival_time="01:30", departure_time="01:35", day=2),
            Station(code="MGS", name="Mughal Sarai", arrival_time="03:45", departure_time="03:55", day=2),
            Station(code="HWH", name="Howrah", arrival_time="09:55", day=2)
        ]
    ),
    Train(
        id="2",
        train_number="12951",
        train_name="Mumbai Rajdhani Express",
        source="New Delhi",
        destination="Mumbai Central",
        departure_time="16:35",
        arrival_time="08:35",
        duration="16h 00m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="1st AC", code="1A", available_seats=38, price=4200),
            TrainClass(name="2nd AC", code="2A", available_seats=68, price=2800),
            TrainClass(name="3rd AC", code="3A", available_seats=95, price=1900)
        ],
        route=[
            Station(code="NDLS", name="New Delhi", departure_time="16:35", day=1),
            Station(code="SWM", name="Sawai Madhopur", arrival_time="21:35", departure_time="21:40", day=1),
            Station(code="KOTA", name="Kota", arrival_time="23:25", departure_time="23:35", day=1),
            Station(code="RTM", name="Ratlam", arrival_time="03:15", departure_time="03:20", day=2),
            Station(code="BRC", name="Vadodara", arrival_time="06:15", departure_time="06:20", day=2),
            Station(code="MMCT", name="Mumbai Central", arrival_time="08:35", day=2)
        ]
    ),
    Train(
        id="3",
        train_number="22301",
        train_name="Vande Bharat Express",
        source="New Delhi",
        destination="Varanasi",
        departure_time="06:00",
        arrival_time="14:00",
        duration="8h 00m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="Executive Chair Car", code="EC", available_seats=28, price=3200),
            TrainClass(name="Chair Car", code="CC", available_seats=52, price=2100)
        ],
        route=[
            Station(code="NDLS", name="New Delhi", departure_time="06:00", day=1),
            Station(code="CNB", name="Kanpur Central", arrival_time="10:15", departure_time="10:20", day=1),
            Station(code="BSB", name="Varanasi", arrival_time="14:00", day=1)
        ]
    ),
    Train(
        id="4",
        train_number="12002",
        train_name="Bhopal Shatabdi Express",
        source="New Delhi",
        destination="Bhopal",
        departure_time="06:15",
        arrival_time="13:45",
        duration="7h 30m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="Executive Chair Car", code="EC", available_seats=25, price=1800),
            TrainClass(name="Chair Car", code="CC", available_seats=60, price=1200)
        ],
        route=[
            Station(code="NDLS", name="New Delhi", departure_time="06:15", day=1),
            Station(code="AGC", name="Agra Cantt", arrival_time="08:35", departure_time="08:40", day=1),
            Station(code="GWL", name="Gwalior", arrival_time="10:05", departure_time="10:10", day=1),
            Station(code="BPL", name="Bhopal", arrival_time="13:45", day=1)
        ]
    ),
    Train(
        id="5",
        train_number="12430",
        train_name="Lucknow AC SF Express",
        source="New Delhi",
        destination="Lucknow",
        departure_time="22:15",
        arrival_time="06:10",
        duration="7h 55m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=74, price=1400),
            TrainClass(name="3rd AC", code="3A", available_seats=105, price=980),
            TrainClass(name="Sleeper", code="SL", available_seats=145, price=450)
        ],
        route=[
            Station(code="NDLS", name="New Delhi", departure_time="22:15", day=1),
            Station(code="MB", name="Moradabad", arrival_time="01:10", departure_time="01:15", day=2),
            Station(code="BE", name="Bareilly", arrival_time="03:00", departure_time="03:05", day=2),
            Station(code="LKO", name="Lucknow", arrival_time="06:10", day=2)
        ]
    ),
    Train(
        id="6",
        train_number="12009",
        train_name="Shatabdi Express",
        source="New Delhi",
        destination="Kalka",
        departure_time="07:40",
        arrival_time="11:40",
        duration="4h 00m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="Executive Chair Car", code="EC", available_seats=22, price=950),
            TrainClass(name="Chair Car", code="CC", available_seats=58, price=620)
        ],
        route=[
            Station(code="NDLS", name="New Delhi", departure_time="07:40", day=1),
            Station(code="PNP", name="Panipat", arrival_time="09:00", departure_time="09:02", day=1),
            Station(code="UMB", name="Ambala Cantt", arrival_time="10:20", departure_time="10:22", day=1),
            Station(code="KLK", name="Kalka", arrival_time="11:40", day=1)
        ]
    ),
    Train(
        id="7",
        train_number="12259",
        train_name="Duronto Express",
        source="New Delhi",
        destination="Sealdah",
        departure_time="16:25",
        arrival_time="07:55",
        duration="15h 30m",
        days=["Mon", "Wed", "Fri"],
        classes=[
            TrainClass(name="1st AC", code="1A", available_seats=42, price=3800),
            TrainClass(name="2nd AC", code="2A", available_seats=78, price=2500),
            TrainClass(name="3rd AC", code="3A", available_seats=110, price=1750)
        ],
        route=[
            Station(code="NDLS", name="New Delhi", departure_time="16:25", day=1),
            Station(code="CNB", name="Kanpur Central", arrival_time="22:35", departure_time="22:40", day=1),
            Station(code="ALD", name="Allahabad", arrival_time="01:10", departure_time="01:15", day=2),
            Station(code="SDAH", name="Sealdah", arrival_time="07:55", day=2)
        ]
    ),
    Train(
        id="8",
        train_number="12303",
        train_name="Poorva Express",
        source="New Delhi",
        destination="Howrah",
        departure_time="16:35",
        arrival_time="11:20",
        duration="18h 45m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=65, price=2100),
            TrainClass(name="3rd AC", code="3A", available_seats=98, price=1450),
            TrainClass(name="Sleeper", code="SL", available_seats=135, price=625)
        ],
        route=[
            Station(code="NDLS", name="New Delhi", departure_time="16:35", day=1),
            Station(code="CNB", name="Kanpur Central", arrival_time="23:15", departure_time="23:25", day=1),
            Station(code="ALD", name="Allahabad", arrival_time="02:15", departure_time="02:25", day=2),
            Station(code="MGS", name="Mughal Sarai", arrival_time="04:45", departure_time="05:00", day=2),
            Station(code="HWH", name="Howrah", arrival_time="11:20", day=2)
        ]
    ),
    Train(
        id="9",
        train_number="12759",
        train_name="Charminar Express",
        source="Hyderabad",
        destination="Chennai Central",
        departure_time="18:35",
        arrival_time="06:20",
        duration="11h 45m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=55, price=1100),
            TrainClass(name="3rd AC", code="3A", available_seats=85, price=750),
            TrainClass(name="Sleeper", code="SL", available_seats=125, price=350)
        ],
        route=[
            Station(code="HYB", name="Hyderabad", departure_time="18:35", day=1),
            Station(code="NLR", name="Nellore", arrival_time="01:20", departure_time="01:25", day=2),
            Station(code="MAS", name="Chennai Central", arrival_time="06:20", day=2)
        ]
    ),
    Train(
        id="10",
        train_number="12650",
        train_name="Karnataka Sampark Kranti",
        source="Hyderabad",
        destination="New Delhi",
        departure_time="15:50",
        arrival_time="13:55",
        duration="22h 05m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="1st AC", code="1A", available_seats=32, price=3800),
            TrainClass(name="2nd AC", code="2A", available_seats=62, price=2400),
            TrainClass(name="3rd AC", code="3A", available_seats=92, price=1650)
        ],
        route=[
            Station(code="HYB", name="Hyderabad", departure_time="15:50", day=1),
            Station(code="NGP", name="Nagpur", arrival_time="23:35", departure_time="23:45", day=1),
            Station(code="BPL", name="Bhopal", arrival_time="05:15", departure_time="05:25", day=2),
            Station(code="NDLS", name="New Delhi", arrival_time="13:55", day=2)
        ]
    ),
    Train(
        id="11",
        train_number="12163",
        train_name="Chennai Duronto",
        source="Chennai Central",
        destination="Mumbai Central",
        departure_time="20:25",
        arrival_time="13:55",
        duration="17h 30m",
        days=["Mon", "Wed", "Fri"],
        classes=[
            TrainClass(name="1st AC", code="1A", available_seats=38, price=4200),
            TrainClass(name="2nd AC", code="2A", available_seats=68, price=2900),
            TrainClass(name="3rd AC", code="3A", available_seats=95, price=1950)
        ],
        route=[
            Station(code="MAS", name="Chennai Central", departure_time="20:25", day=1),
            Station(code="BZA", name="Vijayawada", arrival_time="03:15", departure_time="03:25", day=2),
            Station(code="MMCT", name="Mumbai Central", arrival_time="13:55", day=2)
        ]
    ),
    Train(
        id="12",
        train_number="12578",
        train_name="Bagmati Express",
        source="Bangalore",
        destination="Hyderabad",
        departure_time="21:15",
        arrival_time="07:00",
        duration="9h 45m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=58, price=950),
            TrainClass(name="3rd AC", code="3A", available_seats=88, price=650),
            TrainClass(name="Sleeper", code="SL", available_seats=118, price=295)
        ],
        route=[
            Station(code="SBC", name="Bangalore", departure_time="21:15", day=1),
            Station(code="GNT", name="Guntur", arrival_time="04:10", departure_time="04:15", day=2),
            Station(code="HYB", name="Hyderabad", arrival_time="07:00", day=2)
        ]
    ),
    Train(
        id="13",
        train_number="12434",
        train_name="Chennai Rajdhani",
        source="Chennai Central",
        destination="New Delhi",
        departure_time="15:50",
        arrival_time="09:35",
        duration="17h 45m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="1st AC", code="1A", available_seats=42, price=5200),
            TrainClass(name="2nd AC", code="2A", available_seats=72, price=3400),
            TrainClass(name="3rd AC", code="3A", available_seats=98, price=2300)
        ],
        route=[
            Station(code="MAS", name="Chennai Central", departure_time="15:50", day=1),
            Station(code="BZA", name="Vijayawada", arrival_time="21:20", departure_time="21:30", day=1),
            Station(code="NGP", name="Nagpur", arrival_time="05:15", departure_time="05:25", day=2),
            Station(code="NDLS", name="New Delhi", arrival_time="09:35", day=2)
        ]
    ),
    Train(
        id="14",
        train_number="12704",
        train_name="Falaknuma Express",
        source="Kolkata",
        destination="Hyderabad",
        departure_time="19:55",
        arrival_time="22:00",
        duration="26h 05m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=70, price=2200),
            TrainClass(name="3rd AC", code="3A", available_seats=100, price=1500),
            TrainClass(name="Sleeper", code="SL", available_seats=140, price=650)
        ],
        route=[
            Station(code="HWH", name="Kolkata", departure_time="19:55", day=1),
            Station(code="BBS", name="Bhubaneswar", arrival_time="03:20", departure_time="03:30", day=2),
            Station(code="BZA", name="Vijayawada", arrival_time="14:15", departure_time="14:25", day=2),
            Station(code="HYB", name="Hyderabad", arrival_time="22:00", day=2)
        ]
    ),
    Train(
        id="15",
        train_number="18645",
        train_name="East Coast Express",
        source="Hyderabad",
        destination="Kolkata",
        departure_time="05:50",
        arrival_time="09:20",
        duration="27h 30m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=65, price=2100),
            TrainClass(name="3rd AC", code="3A", available_seats=95, price=1450),
            TrainClass(name="Sleeper", code="SL", available_seats=130, price=625)
        ],
        route=[
            Station(code="HYB", name="Hyderabad", departure_time="05:50", day=1),
            Station(code="BZA", name="Vijayawada", arrival_time="12:40", departure_time="12:50", day=1),
            Station(code="BBS", name="Bhubaneswar", arrival_time="23:15", departure_time="23:25", day=1),
            Station(code="HWH", name="Kolkata", arrival_time="09:20", day=2)
        ]
    ),
    Train(
        id="16",
        train_number="12841",
        train_name="Coromandel Express",
        source="Kolkata",
        destination="Chennai Central",
        departure_time="14:15",
        arrival_time="04:45",
        duration="14h 30m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="1st AC", code="1A", available_seats=40, price=3200),
            TrainClass(name="2nd AC", code="2A", available_seats=75, price=2100),
            TrainClass(name="3rd AC", code="3A", available_seats=105, price=1450)
        ],
        route=[
            Station(code="HWH", name="Kolkata", departure_time="14:15", day=1),
            Station(code="BBS", name="Bhubaneswar", arrival_time="21:00", departure_time="21:10", day=1),
            Station(code="MAS", name="Chennai Central", arrival_time="04:45", day=2)
        ]
    ),
    # Additional Mumbai - Delhi trains
    Train(
        id="17",
        train_name="August Kranti Rajdhani",
        train_number="12953",
        source="Mumbai Central",
        destination="New Delhi",
        departure_time="17:05",
        arrival_time="09:10",
        duration="16h 05m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="1st AC", code="1A", available_seats=35, price=4100),
            TrainClass(name="2nd AC", code="2A", available_seats=70, price=2700),
            TrainClass(name="3rd AC", code="3A", available_seats=100, price=1850)
        ],
        route=[
            Station(code="MMCT", name="Mumbai Central", departure_time="17:05", day=1),
            Station(code="BRC", name="Vadodara", arrival_time="21:10", departure_time="21:15", day=1),
            Station(code="RTM", name="Ratlam", arrival_time="01:25", departure_time="01:30", day=2),
            Station(code="NDLS", name="New Delhi", arrival_time="09:10", day=2)
        ]
    ),
    Train(
        id="18",
        train_name="Golden Temple Mail",
        train_number="12903",
        source="Mumbai Central",
        destination="New Delhi",
        departure_time="11:55",
        arrival_time="08:15",
        duration="20h 20m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=78, price=2400),
            TrainClass(name="3rd AC", code="3A", available_seats=110, price=1650),
            TrainClass(name="Sleeper", code="SL", available_seats=150, price=720)
        ],
        route=[
            Station(code="MMCT", name="Mumbai Central", departure_time="11:55", day=1),
            Station(code="ST", name="Surat", arrival_time="16:10", departure_time="16:15", day=1),
            Station(code="ADI", name="Ahmedabad", arrival_time="19:45", departure_time="19:55", day=1),
            Station(code="NDLS", name="New Delhi", arrival_time="08:15", day=2)
        ]
    ),
    # Delhi - Bangalore trains
    Train(
        id="19",
        train_name="Karnataka Express",
        train_number="12627",
        source="New Delhi",
        destination="Bangalore",
        departure_time="20:55",
        arrival_time="05:55",
        duration="33h 00m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=82, price=3200),
            TrainClass(name="3rd AC", code="3A", available_seats=115, price=2200),
            TrainClass(name="Sleeper", code="SL", available_seats=160, price=950)
        ],
        route=[
            Station(code="NDLS", name="New Delhi", departure_time="20:55", day=1),
            Station(code="BPL", name="Bhopal", arrival_time="06:45", departure_time="06:55", day=2),
            Station(code="NGP", name="Nagpur", arrival_time="16:20", departure_time="16:30", day=2),
            Station(code="SBC", name="Bangalore", arrival_time="05:55", day=3)
        ]
    ),
    Train(
        id="20",
        train_name="Rajdhani Express",
        train_number="12430",
        source="New Delhi",
        destination="Bangalore",
        departure_time="21:30",
        arrival_time="05:00",
        duration="31h 30m",
        days=["Tue", "Thu", "Sat"],
        classes=[
            TrainClass(name="1st AC", code="1A", available_seats=45, price=5800),
            TrainClass(name="2nd AC", code="2A", available_seats=88, price=3800),
            TrainClass(name="3rd AC", code="3A", available_seats=122, price=2650)
        ],
        route=[
            Station(code="NDLS", name="New Delhi", departure_time="21:30", day=1),
            Station(code="BPL", name="Bhopal", arrival_time="08:15", departure_time="08:25", day=2),
            Station(code="SBC", name="Bangalore", arrival_time="05:00", day=3)
        ]
    ),
    # Mumbai - Bangalore trains
    Train(
        id="21",
        train_name="Udyan Express",
        train_number="11301",
        source="Mumbai Central",
        destination="Bangalore",
        departure_time="08:05",
        arrival_time="07:15",
        duration="23h 10m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=72, price=2100),
            TrainClass(name="3rd AC", code="3A", available_seats=105, price=1450),
            TrainClass(name="Sleeper", code="SL", available_seats=145, price=625)
        ],
        route=[
            Station(code="MMCT", name="Mumbai Central", departure_time="08:05", day=1),
            Station(code="PNE", name="Pune", arrival_time="11:35", departure_time="11:45", day=1),
            Station(code="SBC", name="Bangalore", arrival_time="07:15", day=2)
        ]
    ),
    Train(
        id="22",
        train_name="Kanniyakumari Express",
        train_number="16339",
        source="Mumbai Central",
        destination="Bangalore",
        departure_time="13:20",
        arrival_time="10:45",
        duration="21h 25m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=68, price=1950),
            TrainClass(name="3rd AC", code="3A", available_seats=98, price=1350),
            TrainClass(name="Sleeper", code="SL", available_seats=138, price=580)
        ],
        route=[
            Station(code="MMCT", name="Mumbai Central", departure_time="13:20", day=1),
            Station(code="PNE", name="Pune", arrival_time="17:15", departure_time="17:25", day=1),
            Station(code="SBC", name="Bangalore", arrival_time="10:45", day=2)
        ]
    ),
    # Chennai - Bangalore trains
    Train(
        id="23",
        train_name="Shatabdi Express",
        train_number="12007",
        source="Chennai Central",
        destination="Bangalore",
        departure_time="06:00",
        arrival_time="11:15",
        duration="5h 15m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="Executive Chair Car", code="EC", available_seats=30, price=1450),
            TrainClass(name="Chair Car", code="CC", available_seats=65, price=950)
        ],
        route=[
            Station(code="MAS", name="Chennai Central", departure_time="06:00", day=1),
            Station(code="KPD", name="Katpadi", arrival_time="08:10", departure_time="08:15", day=1),
            Station(code="SBC", name="Bangalore", arrival_time="11:15", day=1)
        ]
    ),
    Train(
        id="24",
        train_name="Brindavan Express",
        train_number="12640",
        source="Chennai Central",
        destination="Bangalore",
        departure_time="07:40",
        arrival_time="14:45",
        duration="7h 05m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="Chair Car", code="CC", available_seats=80, price=720),
            TrainClass(name="2nd Sitting", code="2S", available_seats=120, price=350)
        ],
        route=[
            Station(code="MAS", name="Chennai Central", departure_time="07:40", day=1),
            Station(code="AJJ", name="Arakkonam", arrival_time="09:05", departure_time="09:10", day=1),
            Station(code="SBC", name="Bangalore", arrival_time="14:45", day=1)
        ]
    ),
    # Bangalore - Chennai trains
    Train(
        id="25",
        train_name="Lalbagh Express",
        train_number="12607",
        source="Bangalore",
        destination="Chennai Central",
        departure_time="06:45",
        arrival_time="13:00",
        duration="6h 15m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="3rd AC", code="3A", available_seats=95, price=850),
            TrainClass(name="Sleeper", code="SL", available_seats=135, price=380),
            TrainClass(name="2nd Sitting", code="2S", available_seats=100, price=185)
        ],
        route=[
            Station(code="SBC", name="Bangalore", departure_time="06:45", day=1),
            Station(code="JTJ", name="Jolarpettai", arrival_time="09:30", departure_time="09:35", day=1),
            Station(code="MAS", name="Chennai Central", arrival_time="13:00", day=1)
        ]
    ),
    # Hyderabad - Bangalore trains
    Train(
        id="26",
        train_name="Kacheguda Express",
        train_number="12785",
        source="Hyderabad",
        destination="Bangalore",
        departure_time="17:40",
        arrival_time="05:15",
        duration="11h 35m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=66, price=1150),
            TrainClass(name="3rd AC", code="3A", available_seats=96, price=790),
            TrainClass(name="Sleeper", code="SL", available_seats=132, price=350)
        ],
        route=[
            Station(code="HYB", name="Hyderabad", departure_time="17:40", day=1),
            Station(code="GTL", name="Guntakal", arrival_time="22:15", departure_time="22:20", day=1),
            Station(code="SBC", name="Bangalore", arrival_time="05:15", day=2)
        ]
    ),
    Train(
        id="27",
        train_name="Rayalaseema Express",
        train_number="17643",
        source="Hyderabad",
        destination="Bangalore",
        departure_time="18:55",
        arrival_time="06:45",
        duration="11h 50m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="3rd AC", code="3A", available_seats=88, price=750),
            TrainClass(name="Sleeper", code="SL", available_seats=128, price=330)
        ],
        route=[
            Station(code="HYB", name="Hyderabad", departure_time="18:55", day=1),
            Station(code="DHNE", name="Dhone", arrival_time="23:40", departure_time="23:45", day=1),
            Station(code="SBC", name="Bangalore", arrival_time="06:45", day=2)
        ]
    ),
    # Chennai - Hyderabad trains
    Train(
        id="28",
        train_name="Chennai Express",
        train_number="12603",
        source="Chennai Central",
        destination="Hyderabad",
        departure_time="05:55",
        arrival_time="18:00",
        duration="12h 05m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=75, price=1200),
            TrainClass(name="3rd AC", code="3A", available_seats=108, price=820),
            TrainClass(name="Sleeper", code="SL", available_seats=148, price=365)
        ],
        route=[
            Station(code="MAS", name="Chennai Central", departure_time="05:55", day=1),
            Station(code="GDR", name="Gudur", arrival_time="09:20", departure_time="09:25", day=1),
            Station(code="NLR", name="Nellore", arrival_time="10:45", departure_time="10:50", day=1),
            Station(code="HYB", name="Hyderabad", arrival_time="18:00", day=1)
        ]
    ),
    Train(
        id="29",
        train_name="Narayanadri Express",
        train_number="17487",
        source="Chennai Central",
        destination="Hyderabad",
        departure_time="20:40",
        arrival_time="07:50",
        duration="11h 10m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="3rd AC", code="3A", available_seats=92, price=780),
            TrainClass(name="Sleeper", code="SL", available_seats=136, price=345)
        ],
        route=[
            Station(code="MAS", name="Chennai Central", departure_time="20:40", day=1),
            Station(code="RU", name="Renigunta", arrival_time="23:50", departure_time="23:55", day=1),
            Station(code="HYB", name="Hyderabad", arrival_time="07:50", day=2)
        ]
    ),
    # Kolkata - Delhi trains
    Train(
        id="30",
        train_name="Sealdah Rajdhani",
        train_number="12313",
        source="Kolkata",
        destination="New Delhi",
        departure_time="16:55",
        arrival_time="10:05",
        duration="17h 10m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="1st AC", code="1A", available_seats=48, price=3700),
            TrainClass(name="2nd AC", code="2A", available_seats=85, price=2450),
            TrainClass(name="3rd AC", code="3A", available_seats=118, price=1700)
        ],
        route=[
            Station(code="SDAH", name="Kolkata", departure_time="16:55", day=1),
            Station(code="PNBE", name="Patna", arrival_time="23:45", departure_time="23:55", day=1),
            Station(code="NDLS", name="New Delhi", arrival_time="10:05", day=2)
        ]
    ),
    Train(
        id="31",
        train_name="Kolkata Rajdhani",
        train_number="12305",
        source="Kolkata",
        destination="New Delhi",
        departure_time="16:35",
        arrival_time="09:55",
        duration="17h 20m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="1st AC", code="1A", available_seats=44, price=3650),
            TrainClass(name="2nd AC", code="2A", available_seats=80, price=2400),
            TrainClass(name="3rd AC", code="3A", available_seats=112, price=1680)
        ],
        route=[
            Station(code="HWH", name="Kolkata", departure_time="16:35", day=1),
            Station(code="DHN", name="Dhanbad", arrival_time="20:15", departure_time="20:20", day=1),
            Station(code="NDLS", name="New Delhi", arrival_time="09:55", day=2)
        ]
    ),
    # Mumbai - Chennai trains
    Train(
        id="32",
        train_name="Chennai Mail",
        train_number="12163",
        source="Mumbai Central",
        destination="Chennai Central",
        departure_time="21:35",
        arrival_time="04:55",
        duration="31h 20m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="2nd AC", code="2A", available_seats=76, price=2600),
            TrainClass(name="3rd AC", code="3A", available_seats=110, price=1800),
            TrainClass(name="Sleeper", code="SL", available_seats=152, price=780)
        ],
        route=[
            Station(code="MMCT", name="Mumbai Central", departure_time="21:35", day=1),
            Station(code="PNE", name="Pune", arrival_time="01:10", departure_time="01:20", day=2),
            Station(code="BZA", name="Vijayawada", arrival_time="16:40", departure_time="16:50", day=2),
            Station(code="MAS", name="Chennai Central", arrival_time="04:55", day=3)
        ]
    ),
    Train(
        id="33",
        train_name="Dadar Express",
        train_number="11041",
        source="Mumbai Central",
        destination="Chennai Central",
        departure_time="06:25",
        arrival_time="12:45",
        duration="30h 20m",
        days=["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        classes=[
            TrainClass(name="3rd AC", code="3A", available_seats=102, price=1750),
            TrainClass(name="Sleeper", code="SL", available_seats=145, price=760)
        ],
        route=[
            Station(code="DR", name="Mumbai Central", departure_time="06:25", day=1),
            Station(code="PNE", name="Pune", arrival_time="09:50", departure_time="10:00", day=1),
            Station(code="MAS", name="Chennai Central", arrival_time="12:45", day=2)
        ]
    )
]

PACKAGES_DATA = [
    HolidayPackage(
        id="1",
        destination="Golden Triangle Tour",
        description="Experience Delhi, Agra & Jaipur's majestic heritage",
        duration="5 Days / 4 Nights",
        price="Starting from ₹25,999",
        image="https://images.unsplash.com/photo-1567255097545-018d2b9c414c?w=800&q=85"
    ),
    HolidayPackage(
        id="2",
        destination="Kerala Backwaters",
        description="Serene houseboat journey through lush landscapes",
        duration="6 Days / 5 Nights",
        price="Starting from ₹32,999",
        image="https://images.unsplash.com/photo-1694783079572-eaeff4bee78b?w=800&q=85"
    ),
    HolidayPackage(
        id="3",
        destination="Goa Beach Getaway",
        description="Sun, sand, and unforgettable coastal charm",
        duration="4 Days / 3 Nights",
        price="Starting from ₹18,999",
        image="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=85"
    ),
    HolidayPackage(
        id="4",
        destination="Himachal Adventure",
        description="Mountain trails and breathtaking valley views",
        duration="7 Days / 6 Nights",
        price="Starting from ₹38,999",
        image="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=85"
    ),
    HolidayPackage(
        id="5",
        destination="Rajasthan Royal Tour",
        description="Discover palaces, forts, and desert landscapes",
        duration="8 Days / 7 Nights",
        price="Starting from ₹45,999",
        image="https://images.unsplash.com/photo-1603262110119-2d5e1f46bc7e?w=800&q=85"
    ),
    HolidayPackage(
        id="6",
        destination="Darjeeling Tea Gardens",
        description="Rolling hills, tea estates, and mountain railways",
        duration="5 Days / 4 Nights",
        price="Starting from ₹28,999",
        image="https://images.unsplash.com/photo-1563656157432-67560011e209?w=800&q=85"
    )
]

@api_router.get("/")
async def root():
    return {"message": "IRCTC API"}

@api_router.get("/trains", response_model=List[Train])
async def search_trains(
    from_station: Optional[str] = Query(None),
    to_station: Optional[str] = Query(None),
    travel_date: Optional[str] = Query(None),
    train_class: Optional[str] = Query(None)
):
    """Search trains based on filters"""
    filtered_trains = TRAINS_DATA
    
    if from_station:
        filtered_trains = [t for t in filtered_trains if t.source.lower() == from_station.lower()]
    
    if to_station:
        filtered_trains = [t for t in filtered_trains if t.destination.lower() == to_station.lower()]
    
    return filtered_trains

@api_router.get("/trains/{train_id}", response_model=Train)
async def get_train_details(train_id: str):
    """Get detailed information about a specific train"""
    for train in TRAINS_DATA:
        if train.id == train_id:
            return train
    return {"error": "Train not found"}

@api_router.post("/bookings", response_model=BookingResponse)
async def create_booking(booking: BookingRequest):
    """Create a mock booking"""
    # Find the train
    train = None
    for t in TRAINS_DATA:
        if t.id == booking.train_id:
            train = t
            break
    
    if not train:
        return {"error": "Train not found"}
    
    # Generate mock PNR and booking ID
    pnr = f"PNR{uuid.uuid4().hex[:10].upper()}"
    booking_id = str(uuid.uuid4())
    
    booking_response = BookingResponse(
        booking_id=booking_id,
        pnr=pnr,
        status="CONFIRMED",
        train_number=train.train_number,
        train_name=train.train_name,
        passenger_name=booking.passenger_name,
        class_code=booking.class_code,
        seat_number=booking.seat_number,
        from_station=booking.from_station,
        to_station=booking.to_station,
        journey_date=booking.journey_date,
        booking_time=datetime.now(timezone.utc).isoformat()
    )
    
    return booking_response

@api_router.get("/packages", response_model=List[HolidayPackage])
async def get_holiday_packages():
    """Get all holiday packages"""
    return PACKAGES_DATA

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()