import {
  Utensils,
  ShoppingBag,
  Shirt,
  Scissors,
  Wine,
  Pill,
  BookOpen,
  Lightbulb,
  TrainFront,
  Smartphone,
  House,
  Plane,
  PiggyBank,
  Briefcase,
  Coins,
  Gift,
  CircleHelp,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  utensils: Utensils,
  "shopping-bag": ShoppingBag,
  shirt: Shirt,
  scissors: Scissors,
  wine: Wine,
  pill: Pill,
  "book-open": BookOpen,
  lightbulb: Lightbulb,
  "train-front": TrainFront,
  smartphone: Smartphone,
  house: House,
  plane: Plane,
  "piggy-bank": PiggyBank,
  briefcase: Briefcase,
  coins: Coins,
  gift: Gift,
};

export const DEFAULT_CATEGORY_ICON = CircleHelp;
