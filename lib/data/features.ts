import {
  AlertTriangle, BarChart3, Bell, Bus, CalendarClock, ClipboardList, FileBadge, FileCheck2, Fuel, Gauge,
  Link2, LineChart, LocateFixed, MapPinned, MessageSquareText, Receipt, Route, ShieldCheck, Siren, SlidersHorizontal,
  Smartphone, Truck, UserRound, Wallet, Wrench, Leaf, BadgeIndianRupee, Activity, type LucideIcon,
} from "lucide-react";

export interface FeatureGroup {
  id: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  items: { label: string; description: string; icon: LucideIcon }[];
}

export const featureGroups: FeatureGroup[] = [
  {
    id: "operations",
    title: "Fleet Operations",
    summary: "Keep vehicles, drivers and trips organised in one place.",
    icon: Truck,
    items: [
      { label: "Vehicle management", description: "Every vehicle’s profile, documents, branch and status.", icon: Bus },
      { label: "Driver management", description: "Licences, assignments, duty status and trip history.", icon: UserRound },
      { label: "Trip management", description: "Create, assign and close trips with full timelines.", icon: ClipboardList },
      { label: "Route planning", description: "Save routes and stops, and reuse them every day.", icon: Route },
    ],
  },
  {
    id: "tracking",
    title: "Tracking & Safety",
    summary: "Know where vehicles are and when something needs attention.",
    icon: ShieldCheck,
    items: [
      { label: "Live GPS tracking", description: "Vehicle positions on a live map with speed and last update.", icon: LocateFixed },
      { label: "Geofencing", description: "Alerts when a vehicle enters or leaves a defined area.", icon: MapPinned },
      { label: "Overspeed alerts", description: "Get notified when a vehicle crosses your speed limit.", icon: Gauge },
      { label: "Emergency notifications", description: "SOS and incident alerts routed to the right people.", icon: Siren },
    ],
  },
  {
    id: "costs",
    title: "Cost Management",
    summary: "See where money goes, vehicle by vehicle and trip by trip.",
    icon: Wallet,
    items: [
      { label: "Fuel monitoring", description: "Log fill-ups and spot entries that look out of line.", icon: Fuel },
      { label: "Expense tracking", description: "Tolls, parking, repairs and allowances against each trip.", icon: Receipt },
      { label: "Driver settlements", description: "Advances, expenses and balances settled cleanly.", icon: BadgeIndianRupee },
      { label: "Profitability reports", description: "Revenue against cost for each vehicle and trip.", icon: LineChart },
    ],
  },
  {
    id: "maintenance",
    title: "Maintenance & Documents",
    summary: "Stay ahead of services and paperwork deadlines.",
    icon: Wrench,
    items: [
      { label: "Service reminders", description: "Reminders by date or kilometres driven.", icon: CalendarClock },
      { label: "Insurance expiry", description: "Advance alerts before policies lapse.", icon: FileCheck2 },
      { label: "RC and permit management", description: "Store RC, permits and fitness certificates per vehicle.", icon: FileBadge },
      { label: "Pollution certificate reminders", description: "PUC renewal dates tracked automatically.", icon: Leaf },
    ],
  },
  {
    id: "communication",
    title: "Communication",
    summary: "Keep the people waiting informed without extra calls.",
    icon: MessageSquareText,
    items: [
      { label: "Push notifications", description: "Arrivals, delays and trip updates in the app.", icon: Bell },
      { label: "SMS and WhatsApp integration", description: "Planned support for messages on the channels people use.", icon: MessageSquareText },
      { label: "Customer tracking links", description: "Share a live link for a single trip or shipment.", icon: Link2 },
      { label: "Automated arrival alerts", description: "Notify people before the vehicle reaches their stop.", icon: AlertTriangle },
    ],
  },
  {
    id: "analytics",
    title: "Analytics",
    summary: "Turn daily operations into decisions.",
    icon: BarChart3,
    items: [
      { label: "Fleet utilization", description: "How much of your fleet is working, and when.", icon: Activity },
      { label: "Driver performance", description: "Punctuality, alerts and trips per driver.", icon: Smartphone },
      { label: "Vehicle-wise expenses", description: "Cost per vehicle across fuel, repairs and more.", icon: Receipt },
      { label: "Custom reports", description: "Filter by branch, date and vehicle, then export.", icon: SlidersHorizontal },
    ],
  },
];
