import {
  Utensils,
  ShoppingBasket,
  Shirt,
  Scissors,
  Wine,
  HeartPulse,
  BookOpen,
  Lightbulb,
  TrainFront,
  Smartphone,
  House,
  Plane,
  PiggyBank,
  BriefcaseBusiness,
  Coins,
  Gift,
  CircleHelp,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  utensils: Utensils,
  "shopping-basket": ShoppingBasket,
  shirt: Shirt,
  scissors: Scissors,
  wine: Wine,
  "heart-pulse": HeartPulse,
  "book-open": BookOpen,
  lightbulb: Lightbulb,
  "train-front": TrainFront,
  smartphone: Smartphone,
  house: House,
  plane: Plane,
  "piggy-bank": PiggyBank,
  "briefcase-business": BriefcaseBusiness,
  coins: Coins,
  gift: Gift,
};

export const DEFAULT_CATEGORY_ICON = CircleHelp;
