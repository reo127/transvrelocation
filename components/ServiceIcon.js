import {
  Home,
  Building2,
  Briefcase,
  Truck,
  Globe,
  Car,
  Palette,
  Warehouse,
  ShieldCheck,
  FileCheck2,
  MapPin,
  PackageCheck,
  Users,
  Clock,
} from "lucide-react";

const ICON_MAP = {
  Home,
  Building2,
  Briefcase,
  Truck,
  Globe,
  Car,
  Palette,
  Warehouse,
  ShieldCheck,
  FileCheck2,
  MapPin,
  PackageCheck,
  Users,
  Clock,
};

export default function ServiceIcon({ name, className = "h-5 w-5" }) {
  const Icon = ICON_MAP[name] || Truck;
  return <Icon className={className} aria-hidden="true" />;
}
