"use client";

import {
  IconWallet,
  IconCreditCard,
  IconBuildingBank,
  IconCash,
  IconPig,
  IconCoin,
  type TablerIcon,
} from "@tabler/icons-react";

const iconMap: Record<string, TablerIcon> = {
  wallet: IconWallet,
  creditcard: IconCreditCard,
  "credit-card": IconCreditCard,
  credit_card: IconCreditCard,
  buildingbank: IconBuildingBank,
  "building-bank": IconBuildingBank,
  building_bank: IconBuildingBank,
  bank: IconBuildingBank,
  cash: IconCash,
  piggybank: IconPig,
  "piggy-bank": IconPig,
  piggy_bank: IconPig,
  pig: IconPig,
  coin: IconCoin,
};

function normalizeIconName(name: string): string {
  return name.toLowerCase().replace(/[-_\s]/g, "");
}

export function getAccountIcon(iconName: string | null | undefined): TablerIcon {
  if (!iconName || !iconName.trim()) return IconWallet;
  const key = normalizeIconName(iconName);
  return iconMap[key] ?? IconWallet;
}
