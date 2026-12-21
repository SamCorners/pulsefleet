/**
 * SAMPLE DATA — fictional vehicles, drivers and trips used only inside the
 * clearly labelled product previews. Registration numbers follow the Indian
 * format but do not refer to real vehicles.
 */

export type VehicleStatus = "on-trip" | "available" | "maintenance";

export interface Vehicle {
  id: string;
  name: string;
  reg: string;
  type: "School Bus" | "Truck" | "Car" | "Tempo Traveller";
  status: VehicleStatus;
  driver: string;
  driverId: string;
  speed: number; // km/h
  from: string;
  to: string;
  eta?: string;
  routeId?: RouteId;
  /** 0..1 position along the route */
  progress: number;
  /** used for vehicles that are not on a route */
  x: number;
  y: number;
  updated: string;
  fuel: number; // %
  odometer: number;
  nextService: string;
  branch: string;
}

export type RouteId = "r1" | "r2" | "r3" | "r4" | "r5";

/** Map is drawn in a 640 × 420 coordinate space. */
export const routes: Record<RouteId, { d: string; color: string; label: string }> = {
  r1: { d: "M130 168 C 250 172, 330 186, 420 176 S 560 158, 612 152", color: "#12704A", label: "Howrah → Sector V" },
  r2: { d: "M212 26 C 230 128, 246 242, 288 392", color: "#3E7CB1", label: "Dum Dum → Garia" },
  r3: { d: "M386 34 C 396 138, 420 230, 458 372", color: "#12704A", label: "New Town → Ruby" },
  r4: { d: "M128 302 C 250 286, 380 300, 566 324", color: "#7C3AED", label: "Behala → Kasba" },
  r5: { d: "M480 22 C 522 92, 560 150, 620 198", color: "#3E7CB1", label: "Airport → Rajarhat" },
};

export const fleetStats = { total: 48, onTrip: 32, available: 10, maintenance: 6 };

export const vehicles: Vehicle[] = [
  { id: "v1", name: "School Bus 12", reg: "WB 02 AK 4821", type: "School Bus", status: "on-trip", driver: "Rakesh Mondal", driverId: "d1", speed: 28, from: "Salt Lake Stop 4", to: "St. Mary’s School", eta: "8 min", routeId: "r1", progress: 0.42, x: 0, y: 0, updated: "12 sec ago", fuel: 64, odometer: 48210, nextService: "in 1,800 km", branch: "Salt Lake" },
  { id: "v2", name: "Truck 07", reg: "WB 11 D 2093", type: "Truck", status: "on-trip", driver: "Imran Sheikh", driverId: "d2", speed: 46, from: "Dankuni Hub", to: "Siliguri Depot", eta: "6 h 40 min", routeId: "r2", progress: 0.3, x: 0, y: 0, updated: "20 sec ago", fuel: 41, odometer: 182540, nextService: "Due in 6 days", branch: "Dankuni" },
  { id: "v3", name: "Innova 04", reg: "WB 26 Q 7710", type: "Car", status: "on-trip", driver: "Arjun Thapa", driverId: "d3", speed: 34, from: "Howrah Station", to: "Hotel, Salt Lake", eta: "14 min", routeId: "r3", progress: 0.55, x: 0, y: 0, updated: "8 sec ago", fuel: 72, odometer: 64120, nextService: "in 4,200 km", branch: "New Town" },
  { id: "v4", name: "Truck 15", reg: "WB 11 F 1184", type: "Truck", status: "on-trip", driver: "Sk. Rahim", driverId: "d4", speed: 22, from: "Behala Warehouse", to: "Kalyani Depot", eta: "11 min", routeId: "r4", progress: 0.48, x: 0, y: 0, updated: "15 sec ago", fuel: 55, odometer: 39870, nextService: "in 900 km", branch: "Behala" },
  { id: "v5", name: "Traveller 02", reg: "WB 74 B 3320", type: "Tempo Traveller", status: "on-trip", driver: "Pradip Ghosh", driverId: "d5", speed: 52, from: "Netaji Subhas Airport", to: "Hotel, Rajarhat", eta: "22 min", routeId: "r5", progress: 0.35, x: 0, y: 0, updated: "5 sec ago", fuel: 80, odometer: 92310, nextService: "in 2,600 km", branch: "Airport" },
  { id: "v6", name: "School Bus 08", reg: "WB 02 AK 4790", type: "School Bus", status: "on-trip", driver: "Biswajit Roy", driverId: "d6", speed: 24, from: "Lake Town", to: "St. Mary’s School", eta: "17 min", routeId: "r2", progress: 0.72, x: 0, y: 0, updated: "18 sec ago", fuel: 58, odometer: 51460, nextService: "in 3,100 km", branch: "Salt Lake" },
  { id: "v7", name: "Dzire 11", reg: "WB 26 P 6625", type: "Car", status: "on-trip", driver: "Manoj Kumar", driverId: "d7", speed: 41, from: "Garia", to: "Netaji Subhas Airport", eta: "26 min", routeId: "r1", progress: 0.78, x: 0, y: 0, updated: "10 sec ago", fuel: 47, odometer: 71880, nextService: "in 600 km", branch: "New Town" },
  { id: "v8", name: "School Bus 05", reg: "WB 02 AK 1290", type: "School Bus", status: "on-trip", driver: "Gopal Saha", driverId: "d8", speed: 18, from: "Kasba", to: "St. Mary’s School", eta: "6 min", routeId: "r4", progress: 0.16, x: 0, y: 0, updated: "22 sec ago", fuel: 36, odometer: 44110, nextService: "in 1,200 km", branch: "Behala" },
  { id: "v9", name: "Truck 11", reg: "WB 11 E 5402", type: "Truck", status: "available", driver: "Anil Yadav", driverId: "d9", speed: 0, from: "Dankuni Hub", to: "—", progress: 0, x: 168, y: 236, updated: "3 min ago", fuel: 88, odometer: 154300, nextService: "in 5,000 km", branch: "Dankuni" },
  { id: "v10", name: "Innova 07", reg: "WB 26 N 2218", type: "Car", status: "available", driver: "Tapas Barman", driverId: "d10", speed: 0, from: "New Town Yard", to: "—", progress: 0, x: 520, y: 252, updated: "1 min ago", fuel: 66, odometer: 58840, nextService: "in 2,900 km", branch: "New Town" },
  { id: "v11", name: "School Bus 03", reg: "WB 02 AJ 9054", type: "School Bus", status: "maintenance", driver: "Debashis Paul", driverId: "d11", speed: 0, from: "Service Centre, Tiljala", to: "—", progress: 0, x: 352, y: 352, updated: "Today, 7:40 AM", fuel: 22, odometer: 112760, nextService: "In service", branch: "Salt Lake" },
  { id: "v12", name: "Truck 02", reg: "WB 11 C 8817", type: "Truck", status: "maintenance", driver: "Sunil Das", driverId: "d12", speed: 0, from: "Workshop, Howrah", to: "—", progress: 0, x: 98, y: 120, updated: "Yesterday", fuel: 30, odometer: 210430, nextService: "Brake work", branch: "Dankuni" },
];

export const statusMeta: Record<VehicleStatus, { label: string; color: string; badge: string }> = {
  "on-trip": { label: "On Trip", color: "#12704A", badge: "bg-brand-50 text-brand-600 ring-brand/20" },
  available: { label: "Available", color: "#3E7CB1", badge: "bg-sky-50 text-sky-800 ring-sky-700/20" },
  maintenance: { label: "Maintenance", color: "#D97706", badge: "bg-amber-50 text-amber-700 ring-amber-600/20" },
};

export const drivers = [
  { id: "d1", name: "Rakesh Mondal", vehicle: "WB 02 AK 4821", status: "On duty", trips: 12, onTime: 96, licence: "Mar 2029", alerts: 0 },
  { id: "d2", name: "Imran Sheikh", vehicle: "WB 11 D 2093", status: "On duty", trips: 4, onTime: 88, licence: "Aug 2027", alerts: 2 },
  { id: "d3", name: "Arjun Thapa", vehicle: "WB 26 Q 7710", status: "On duty", trips: 18, onTime: 94, licence: "Jan 2028", alerts: 0 },
  { id: "d4", name: "Sk. Rahim", vehicle: "WB 11 F 1184", status: "On duty", trips: 21, onTime: 91, licence: "Nov 2026", alerts: 1 },
  { id: "d5", name: "Pradip Ghosh", vehicle: "WB 74 B 3320", status: "On duty", trips: 9, onTime: 98, licence: "Jun 2030", alerts: 0 },
  { id: "d9", name: "Anil Yadav", vehicle: "WB 11 E 5402", status: "Off duty", trips: 5, onTime: 90, licence: "Feb 2027", alerts: 1 },
  { id: "d11", name: "Debashis Paul", vehicle: "WB 02 AJ 9054", status: "On leave", trips: 0, onTime: 93, licence: "Feb 2027", alerts: 0 },
];

export const trips = [
  { id: "TRP-24118", vehicle: "WB 02 AK 4821", driver: "Rakesh Mondal", route: "Salt Lake → St. Mary’s School", start: "07:05", eta: "07:52", status: "In progress", progress: 62 },
  { id: "TRP-24119", vehicle: "WB 11 D 2093", driver: "Imran Sheikh", route: "Dankuni Hub → Siliguri Depot", start: "05:30", eta: "15:10", status: "Delayed", progress: 30 },
  { id: "TRP-24121", vehicle: "WB 26 Q 7710", driver: "Arjun Thapa", route: "Howrah Station → Hotel, Salt Lake", start: "07:20", eta: "08:15", status: "In progress", progress: 55 },
  { id: "TRP-24122", vehicle: "WB 11 F 1184", driver: "Sk. Rahim", route: "Behala Warehouse → Kalyani Depot", start: "08:00", eta: "12:30", status: "In progress", progress: 41 },
  { id: "TRP-24125", vehicle: "WB 74 B 3320", driver: "Pradip Ghosh", route: "Airport → Rajarhat", start: "08:10", eta: "08:55", status: "In progress", progress: 35 },
  { id: "TRP-24130", vehicle: "WB 26 N 2218", driver: "Tapas Barman", route: "New Town Yard → Airport drop", start: "13:30", eta: "14:20", status: "Scheduled", progress: 0 },
  { id: "TRP-24102", vehicle: "WB 02 AK 4790", driver: "Biswajit Roy", route: "Lake Town → St. Mary’s School", start: "06:40", eta: "07:30", status: "Completed", progress: 100 },
] as const;

export const fuelWeek = [
  { day: "Mon", fuel: 38400, other: 9200 },
  { day: "Tue", fuel: 41200, other: 7600 },
  { day: "Wed", fuel: 36900, other: 11800 },
  { day: "Thu", fuel: 44800, other: 8400 },
  { day: "Fri", fuel: 47100, other: 10300 },
  { day: "Sat", fuel: 32600, other: 6900 },
  { day: "Sun", fuel: 18200, other: 3100 },
];

export const expenseSplit = [
  { name: "Fuel", value: 259200, color: "#12704A" },
  { name: "Tolls", value: 31800, color: "#3E7CB1" },
  { name: "Maintenance", value: 27400, color: "#7C3AED" },
  { name: "Driver allowance", value: 21500, color: "#D97706" },
  { name: "Parking & misc.", value: 6600, color: "#94A3B8" },
];

export const fuelFlags = [
  { reg: "WB 11 D 2093", note: "Fill-up 18% above this route’s average", when: "Today, 06:12" },
  { reg: "WB 26 P 6625", note: "Two fill-ups within 90 km", when: "Yesterday, 19:40" },
];

export const maintenance = [
  { reg: "WB 11 D 2093", item: "Engine oil & filter", due: "Due in 6 days", level: "soon" },
  { reg: "WB 26 P 6625", item: "Tyre rotation", due: "Due in 600 km", level: "soon" },
  { reg: "WB 02 AJ 9054", item: "Clutch overhaul", due: "In workshop", level: "now" },
  { reg: "WB 11 C 8817", item: "Brake pads", due: "In workshop", level: "now" },
  { reg: "WB 11 F 1184", item: "General service", due: "Due in 900 km", level: "ok" },
] as const;

export const documents = [
  { reg: "WB 02 AK 4821", doc: "Insurance", expires: "04 Jan 2027", days: 14 },
  { reg: "WB 11 D 2093", doc: "National permit", expires: "29 Dec 2026", days: 8 },
  { reg: "WB 11 F 1184", doc: "PUC certificate", expires: "10 Jan 2027", days: 20 },
  { reg: "WB 74 B 3320", doc: "Fitness certificate", expires: "18 Feb 2027", days: 59 },
  { reg: "WB 26 Q 7710", doc: "RC renewal", expires: "02 Mar 2027", days: 71 },
];

export const utilization30 = Array.from({ length: 30 }, (_, i) => ({
  day: `${i + 1}`,
  utilization: Math.round(62 + 14 * Math.sin(i / 3.2) + (i % 7 === 6 ? -18 : 0) + i * 0.35),
  onTime: Math.round(86 + 6 * Math.cos(i / 4) + (i % 7 === 6 ? 4 : 0)),
}));

export const vehicleExpenses = [
  { reg: "WB 11 D 2093", revenue: 168000, cost: 121500 },
  { reg: "WB 11 E 5402", revenue: 142000, cost: 98600 },
  { reg: "WB 74 B 3320", revenue: 96500, cost: 58200 },
  { reg: "WB 11 F 1184", revenue: 71200, cost: 46900 },
  { reg: "WB 26 Q 7710", revenue: 64800, cost: 40100 },
];

export const driverScores = [
  { name: "P. Ghosh", score: 94 },
  { name: "R. Mondal", score: 91 },
  { name: "A. Thapa", score: 88 },
  { name: "Sk. Rahim", score: 84 },
  { name: "I. Sheikh", score: 76 },
];
