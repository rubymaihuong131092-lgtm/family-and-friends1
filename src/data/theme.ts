import type { UnitColorTheme } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_classroom_friends_1798022618588.jpg';

export const UNIT_BANNERS = {
  schoolToys: '/src/assets/images/unit_school_toys_1798022617854.jpg',
  familyHome: '/src/assets/images/unit_family_home_1798022619851.jpg',
  foodLunchbox: '/src/assets/images/unit_food_lunchbox_1798022617675.jpg',
  zooBeach: '/src/assets/images/unit_zoo_beach_1798022618848.jpg',
} as const;

export interface ThemeTokens {
  surfaceSoft: string;
  textAccent: string;
  borderSoft: string;
  buttonBg: string;
  buttonHover: string;
  iconBg: string;
  barFill: string;
}

export const UNIT_THEME_STYLES: Record<UnitColorTheme, ThemeTokens> = {
  sky: {
    surfaceSoft: 'bg-sky-50',
    textAccent: 'text-sky-700',
    borderSoft: 'border-sky-200',
    buttonBg: 'bg-sky-600',
    buttonHover: 'hover:bg-sky-700',
    iconBg: 'bg-sky-100',
    barFill: 'bg-sky-600',
  },
  amber: {
    surfaceSoft: 'bg-amber-50',
    textAccent: 'text-amber-700',
    borderSoft: 'border-amber-200',
    buttonBg: 'bg-amber-600',
    buttonHover: 'hover:bg-amber-700',
    iconBg: 'bg-amber-100',
    barFill: 'bg-amber-500',
  },
  emerald: {
    surfaceSoft: 'bg-emerald-50',
    textAccent: 'text-emerald-700',
    borderSoft: 'border-emerald-200',
    buttonBg: 'bg-emerald-600',
    buttonHover: 'hover:bg-emerald-700',
    iconBg: 'bg-emerald-100',
    barFill: 'bg-emerald-600',
  },
  rose: {
    surfaceSoft: 'bg-rose-50',
    textAccent: 'text-rose-700',
    borderSoft: 'border-rose-200',
    buttonBg: 'bg-rose-600',
    buttonHover: 'hover:bg-rose-700',
    iconBg: 'bg-rose-100',
    barFill: 'bg-rose-600',
  },
  indigo: {
    surfaceSoft: 'bg-indigo-50',
    textAccent: 'text-indigo-700',
    borderSoft: 'border-indigo-200',
    buttonBg: 'bg-indigo-600',
    buttonHover: 'hover:bg-indigo-700',
    iconBg: 'bg-indigo-100',
    barFill: 'bg-indigo-600',
  },
  teal: {
    surfaceSoft: 'bg-teal-50',
    textAccent: 'text-teal-700',
    borderSoft: 'border-teal-200',
    buttonBg: 'bg-teal-600',
    buttonHover: 'hover:bg-teal-700',
    iconBg: 'bg-teal-100',
    barFill: 'bg-teal-600',
  },
};
