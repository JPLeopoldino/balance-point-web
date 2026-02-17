"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type PaymentStatusFilter = "all" | "paid" | "unpaid" | "overdue";

export interface BillFiltersState {
  payment_status: PaymentStatusFilter;
  search: string;
}

interface BillFiltersProps {
  filters: BillFiltersState;
  setFilters: (f: BillFiltersState) => void;
}

export default function BillFilters({ filters, setFilters }: BillFiltersProps) {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <div className="space-y-2">
        <Label htmlFor="bill-search">Search</Label>
        <Input
          id="bill-search"
          placeholder="Search by name, category..."
          value={filters.search}
          onChange={(e) =>
            setFilters({ ...filters, search: e.target.value })
          }
          className="w-[200px]"
        />
      </div>
      <div className="space-y-2">
        <Label>Status</Label>
        <Select
          value={filters.payment_status}
          onValueChange={(value: PaymentStatusFilter) =>
            setFilters({ ...filters, payment_status: value })
          }
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="All" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="unpaid">Unpaid</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
