import {
  Refrigerator,
  WashingMachine,
  AirVent,
  Microwave,
  CookingPot,
  Wrench,
  ClipboardCheck,
  Clock,
  ShieldCheck,
  MessageCircle,
  CalendarCheck,
} from 'lucide-react'

// Maps the string names used in data files to Lucide components.
export const ICONS = {
  Refrigerator,
  WashingMachine,
  AirVent,
  Microwave,
  CookingPot,
  Wrench,
  ClipboardCheck,
  Clock,
  ShieldCheck,
  MessageCircle,
  CalendarCheck,
}

export const getIcon = (name) => ICONS[name] || Wrench
