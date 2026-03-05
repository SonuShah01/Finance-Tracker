import {
    Utensils,
    Car,
    ShoppingBag,
    Film,
    Receipt,
    HeartPulse,
    Plane,
    Briefcase,
    Home,
    Zap,
    Coffee,
    Droplet,
    Wallet,
    LucideIcon,
} from 'lucide-react';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
    food: Utensils,
    transport: Car,
    shopping: ShoppingBag,
    entertainment: Film,
    bills: Receipt,
    health: HeartPulse,
    travel: Plane,
    salary: Briefcase,
    housing: Home,
    utilities: Zap,
    coffee: Coffee,
    water: Droplet,
    income: Briefcase,
    other: Wallet,
};

export function getCategoryIcon(category: string): LucideIcon {
    return CATEGORY_ICONS[category?.toLowerCase()] ?? Wallet;
}
