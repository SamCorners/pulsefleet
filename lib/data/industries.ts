import {
  BadgeIndianRupee, BellRing, Bus, CalendarCheck, CalendarDays, Car, ClipboardList, FileText, Fuel, Link2, MapPinned,
  Navigation, Play, Receipt, Route, School, ShieldCheck, Truck, UserCheck, UserRoundCheck, type LucideIcon,
} from "lucide-react";

export type IndustryId = "school" | "logistics" | "travel";
export type VehicleKind = "bus" | "truck" | "traveller";

/** Who carries out a step. Shown as a small chip in the workflow. */
export type Actor = "Admin" | "Driver" | "Parent" | "Attendant" | "Transport office" | "Customer" | "Traveller" | "Booking desk";

/** A small UI preview for a workflow step (sample data). */
export type StepVisual =
  | {
      kind: "phone";
      app: string;
      title: string;
      lines: { label: string; value: string; tone?: "blue" | "teal" | "amber" }[];
      button?: string;
    }
  | {
      kind: "admin";
      title: string;
      rows: { label: string; value: string; tone?: "blue" | "teal" | "amber" | "rose" }[];
      note?: { text: string; tone: "blue" | "teal" | "amber" | "rose" };
    };

export interface WorkflowStep {
  /** Short label shown in the floating pill above the active step */
  tag: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  actor: Actor;
  details: string[];
  visual: StepVisual;
}

export interface Industry {
  id: IndustryId;
  slug: string;
  name: string;
  shortName: string;
  formValue: string;
  icon: LucideIcon;
  vehicle: VehicleKind;
  audience: string;
  headline: string;
  description: string;
  problem: string;
  endUser: { who: string; text: string };
  features: string[];
  cta: string;
  sceneCaption: string;
  /** Step-by-step "a day with PulseFleet" workflow */
  steps: WorkflowStep[];
}

/**
 * To add an industry: append an object here (including its `steps`) and add
 * its form value. Tabs, menus, footer, form options, solution pages and the
 * sitemap update automatically.
 */
export const industries: Industry[] = [
  {
    id: "school",
    slug: "school-transport",
    name: "School & College Transport",
    shortName: "Schools",
    formValue: "School & College",
    icon: Bus,
    vehicle: "bus",
    audience: "Schools, colleges and their transport contractors",
    headline: "Know where every school bus is.",
    description: "Manage school transportation while keeping parents informed from morning pickup to afternoon drop-off.",
    problem:
      "Transport desks field dozens of “Where is the bus?” calls every morning, attendance is noted on paper, and a breakdown means calling parents one by one.",
    endUser: {
      who: "Parents",
      text: "See the bus on a map, get a heads-up before it reaches their stop, and know when their child has boarded.",
    },
    features: [
      "Live school bus tracking",
      "Student pickup and drop attendance",
      "Parent mobile application",
      "Estimated arrival time",
      "Bus arrival and delay notifications",
      "Student absence requests",
      "Route and stop management",
      "Bus replacement management",
      "Transport fee tracking",
      "Emergency alerts",
    ],
    cta: "Explore School Transport",
    sceneCaption: "Morning route · 38 students",
    steps: [
      {
        tag: "Setup",
        title: "Routes & stops",
        summary: "The school adds buses, routes and stops, and assigns each student to a stop.",
        icon: Route,
        actor: "Admin",
        details: ["Add buses, drivers and attendants", "Create routes with stops and timings", "Assign students to their pickup stop"],
        visual: {
          kind: "admin",
          title: "Route 4 · Morning",
          rows: [
            { label: "Bus", value: "School Bus 12 · WB 02 AK 4821" },
            { label: "Driver", value: "Rakesh Mondal" },
            { label: "Stops", value: "5 stops" },
            { label: "Students", value: "38 assigned", tone: "teal" },
          ],
        },
      },
      {
        tag: "Trip start",
        title: "Bus starts trip",
        summary: "The driver taps Start Trip. Tracking begins through the GPS device or the driver’s phone.",
        icon: Play,
        actor: "Driver",
        details: ["Today’s route appears in the driver app", "One tap starts the trip", "The bus appears live on the school dashboard"],
        visual: {
          kind: "phone",
          app: "Driver app",
          title: "Morning Route 4",
          lines: [
            { label: "First stop", value: "Lake Gardens · 7:10 AM" },
            { label: "Status", value: "Trip started · 7:05 AM", tone: "teal" },
          ],
          button: "Navigate to stop",
        },
      },
      {
        tag: "Alert sent",
        title: "Parents alerted",
        summary: "Parents follow the bus live and get a notification before it reaches their stop.",
        icon: BellRing,
        actor: "Parent",
        details: ["Live bus location in the parent app", "Estimated arrival time for their stop", "Delay notifications if the bus runs late"],
        visual: {
          kind: "phone",
          app: "Parent app",
          title: "Your child’s school bus is 5 minutes away.",
          lines: [
            { label: "Bus", value: "School Bus 12 · 1.6 km", tone: "blue" },
            { label: "Stop", value: "Salt Lake Stop 4" },
          ],
        },
      },
      {
        tag: "Boarded",
        title: "Attendance marked",
        summary: "The attendant marks each student as boarded. Parents get a separate confirmation.",
        icon: UserCheck,
        actor: "Attendant",
        details: ["Bus location and student attendance are tracked separately", "Absent students are flagged", "Parents can send absence requests"],
        visual: {
          kind: "phone",
          app: "Parent app",
          title: "Aarav boarded the bus",
          lines: [
            { label: "Attendance", value: "Boarded · 7:18 AM", tone: "teal" },
            { label: "Bus location", value: "Near Stop 4 · live", tone: "blue" },
          ],
        },
      },
      {
        tag: "Arrived",
        title: "Safe arrival",
        summary: "The school sees every bus arrive. Delays, breakdowns and SOS alerts go to the transport desk.",
        icon: School,
        actor: "Admin",
        details: ["All buses on one live map", "Delay and emergency alerts", "Replacement bus can be assigned quickly"],
        visual: {
          kind: "admin",
          title: "Morning arrivals",
          rows: [
            { label: "Arrived", value: "11 of 12 buses", tone: "teal" },
            { label: "Students on campus", value: "402 of 418" },
            { label: "Bus 08", value: "Delayed · 6 min", tone: "amber" },
          ],
        },
      },
      {
        tag: "Reports",
        title: "Reports & fees",
        summary: "Attendance, trip history and transport fee status are ready without paperwork.",
        icon: FileText,
        actor: "Admin",
        details: ["Daily attendance and trip reports", "Transport fee tracking by student", "Bus-wise history for audits"],
        visual: {
          kind: "admin",
          title: "December summary",
          rows: [
            { label: "Trips completed", value: "524" },
            { label: "Transport fee paid", value: "312 of 340 students", tone: "teal" },
            { label: "Fee pending", value: "28 students", tone: "amber" },
          ],
        },
      },
    ],
  },
  {
    id: "logistics",
    slug: "logistics-transportation",
    name: "Logistics & Transportation",
    shortName: "Logistics",
    formValue: "Logistics & Transportation",
    icon: Truck,
    vehicle: "truck",
    audience: "Transporters, fleet owners and freight operators",
    headline: "Track your trucks, shipments and operating costs.",
    description: "Give transport businesses complete visibility into their vehicles, shipments and daily operations.",
    problem:
      "Trip costs live in diaries and WhatsApp photos, drivers are hard to reach on the highway, and it’s unclear which trucks actually make money.",
    endUser: {
      who: "Consignors & customers",
      text: "Open a tracking link to see where their shipment is and when it should arrive — without calling your office.",
    },
    features: [
      "Real-time truck tracking",
      "Shipment tracking",
      "Trip planning and dispatch",
      "Fuel monitoring",
      "Driver management",
      "Route deviation alerts",
      "Vehicle maintenance",
      "Trip expenses",
      "Customer tracking links",
      "Vehicle-wise profitability",
    ],
    cta: "Explore Logistics Solutions",
    sceneCaption: "Kolkata → Siliguri · 22 MT",
    steps: [
      {
        tag: "Dispatch",
        title: "Trip created",
        summary: "The office enters the consignment, picks a truck and driver, and sets the route.",
        icon: ClipboardList,
        actor: "Transport office",
        details: ["Consignment, weight and freight amount", "Truck and driver assignment", "Driver advance recorded"],
        visual: {
          kind: "admin",
          title: "LR-58213 · New trip",
          rows: [
            { label: "Route", value: "Dankuni → Siliguri" },
            { label: "Truck", value: "WB 11 D 2093 · 22 MT" },
            { label: "Driver", value: "Imran Sheikh" },
            { label: "Advance", value: "₹8,000", tone: "blue" },
          ],
        },
      },
      {
        tag: "On the road",
        title: "Driver starts",
        summary: "The driver accepts the trip in the app and starts it. The truck shows up live on the map.",
        icon: Play,
        actor: "Driver",
        details: ["Trip details and route in the app", "Tracking through GPS device or phone", "Loading photo can be attached"],
        visual: {
          kind: "phone",
          app: "Driver app",
          title: "Trip LR-58213",
          lines: [
            { label: "Route", value: "Dankuni → Siliguri" },
            { label: "Status", value: "Trip started · 5:30 AM", tone: "teal" },
          ],
          button: "Report incident",
        },
      },
      {
        tag: "Live alerts",
        title: "Live monitoring",
        summary: "The office sees every truck live, with alerts for route deviation, long halts and overspeeding.",
        icon: MapPinned,
        actor: "Transport office",
        details: ["All trucks on one map", "Route deviation and halt alerts", "Speed and last-update time"],
        visual: {
          kind: "admin",
          title: "Live alerts",
          rows: [
            { label: "WB 11 D 2093", value: "On route · 46 km/h", tone: "teal" },
            { label: "WB 11 C 4410", value: "Off route · Bardhaman", tone: "amber" },
            { label: "WB 11 E 5402", value: "Halt 2 h 10 min", tone: "rose" },
          ],
        },
      },
      {
        tag: "Shared link",
        title: "Customer tracks",
        summary: "The customer gets a tracking link and sees where the shipment is — no phone calls needed.",
        icon: Link2,
        actor: "Customer",
        details: ["Live location on a simple page", "Expected arrival time", "No app download needed"],
        visual: {
          kind: "phone",
          app: "Tracking link",
          title: "Shipment LR-58213",
          lines: [
            { label: "Current", value: "Near Malda", tone: "blue" },
            { label: "Expected", value: "Tomorrow, 10:30 AM" },
          ],
        },
      },
      {
        tag: "Bills",
        title: "Fuel & expenses",
        summary: "The driver uploads diesel, toll and other bills from the app, against this trip.",
        icon: Fuel,
        actor: "Driver",
        details: ["Photo of each bill", "Expenses linked to the trip", "Unusual fuel entries flagged"],
        visual: {
          kind: "phone",
          app: "Driver app",
          title: "Add expense",
          lines: [
            { label: "Diesel", value: "₹12,400 · bill attached" },
            { label: "Toll", value: "₹1,860" },
          ],
          button: "Submit",
        },
      },
      {
        tag: "Profit",
        title: "Delivered & settled",
        summary: "Proof of delivery closes the trip. The office sees trip-wise profit and settles the driver.",
        icon: BadgeIndianRupee,
        actor: "Transport office",
        details: ["Delivery confirmed with photo", "Driver advance settled", "Profit per trip and per truck"],
        visual: {
          kind: "admin",
          title: "LR-58213 · Closed",
          rows: [
            { label: "Freight", value: "₹62,000" },
            { label: "Trip costs", value: "₹41,300" },
            { label: "Trip profit", value: "₹20,700", tone: "teal" },
          ],
        },
      },
    ],
  },
  {
    id: "travel",
    slug: "travel-car-rental",
    name: "Travel & Car Rental",
    shortName: "Travel",
    formValue: "Travel & Car Rental",
    icon: Car,
    vehicle: "traveller",
    audience: "Travel agencies, tour operators and rental companies",
    headline: "Manage bookings, vehicles and drivers in one place.",
    description: "Help travel agencies, tour operators and rental companies manage their fleet and customer bookings.",
    problem:
      "Bookings sit in notebooks and chats, double-booking a vehicle is easy, and settling advances and driver payments takes hours.",
    endUser: {
      who: "Travellers",
      text: "Receive driver and vehicle details before pickup and follow the vehicle on its way to the airport or station.",
    },
    features: [
      "Booking management",
      "Vehicle availability calendar",
      "Driver assignment",
      "Airport and railway station transfers",
      "Multi-day trip management",
      "Customer journey tracking",
      "Advance and balance payments",
      "Driver settlements",
      "Invoice generation",
      "Trip-wise profitability",
    ],
    cta: "Explore Travel Solutions",
    sceneCaption: "Bagdogra Airport pickup · 12 seats",
    steps: [
      {
        tag: "Booking",
        title: "Booking added",
        summary: "The booking desk records the customer, dates, pickup point, vehicle type and advance.",
        icon: CalendarDays,
        actor: "Booking desk",
        details: ["Airport, station and multi-day trips", "Advance payment recorded", "All bookings in one list"],
        visual: {
          kind: "admin",
          title: "BK-1187 · New booking",
          rows: [
            { label: "Trip", value: "Bagdogra → Gangtok · 3 days" },
            { label: "Vehicle type", value: "Tempo Traveller · 12 seats" },
            { label: "Advance", value: "₹4,000 received", tone: "teal" },
          ],
        },
      },
      {
        tag: "Assigned",
        title: "Vehicle & driver",
        summary: "The availability calendar shows which vehicles are free, so nothing gets double-booked.",
        icon: CalendarCheck,
        actor: "Booking desk",
        details: ["Free vehicles for the chosen dates", "Driver assigned to the booking", "Clash warnings before confirming"],
        visual: {
          kind: "admin",
          title: "Availability · 24–26 Dec",
          rows: [
            { label: "Traveller 02", value: "Free · assigned", tone: "teal" },
            { label: "Traveller 05", value: "Booked · wedding", tone: "amber" },
            { label: "Driver", value: "Pradip Ghosh" },
          ],
        },
      },
      {
        tag: "Details sent",
        title: "Traveller informed",
        summary: "The traveller receives the driver name, vehicle number and pickup time before the trip.",
        icon: UserRoundCheck,
        actor: "Traveller",
        details: ["Driver and vehicle details", "Pickup time and place", "Contact options"],
        visual: {
          kind: "phone",
          app: "Traveller updates",
          title: "Your ride is confirmed",
          lines: [
            { label: "Driver", value: "Pradip G." },
            { label: "Vehicle", value: "WB 74 B 3320" },
            { label: "Pickup", value: "Bagdogra Airport · 10:40", tone: "blue" },
          ],
        },
      },
      {
        tag: "On the way",
        title: "Live journey",
        summary: "The traveller and the office follow the vehicle live — from pickup to drop.",
        icon: Navigation,
        actor: "Traveller",
        details: ["Live location and arrival time", "Day-wise progress on tours", "Office sees every vehicle on the map"],
        visual: {
          kind: "phone",
          app: "Traveller updates",
          title: "Driver is on the way",
          lines: [
            { label: "Distance", value: "6 km away", tone: "teal" },
            { label: "Arrives", value: "10:40 AM" },
          ],
        },
      },
      {
        tag: "Expenses",
        title: "Driver settlement",
        summary: "The driver logs fuel, tolls and parking. Allowances and settlements are calculated per trip.",
        icon: Receipt,
        actor: "Driver",
        details: ["Expenses added from the app", "Night halt and driver allowance", "Clear settlement at trip end"],
        visual: {
          kind: "admin",
          title: "Driver settlement · BK-1187",
          rows: [
            { label: "Fuel & tolls", value: "₹5,850" },
            { label: "Driver allowance", value: "₹1,500" },
            { label: "To settle", value: "₹3,450", tone: "blue" },
          ],
        },
      },
      {
        tag: "Invoice",
        title: "Invoice & profit",
        summary: "An invoice is generated, the balance payment is tracked and trip profit is visible.",
        icon: ShieldCheck,
        actor: "Booking desk",
        details: ["Invoice generated from the booking", "Advance and balance tracked", "Profit for each trip"],
        visual: {
          kind: "admin",
          title: "INV-0412 · BK-1187",
          rows: [
            { label: "Trip amount", value: "₹13,500" },
            { label: "Advance paid", value: "₹4,000", tone: "teal" },
            { label: "Balance due", value: "₹9,500", tone: "amber" },
          ],
        },
      },
    ],
  },
];

export const businessTypes = [...industries.map((i) => i.formValue), "Other"];

export const getIndustry = (id: string) => industries.find((i) => i.id === id);
export const getIndustryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
