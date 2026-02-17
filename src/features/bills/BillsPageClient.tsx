"use client";

import { useState, useMemo } from "react";
import { useBills } from "@/hooks/useBills";
import { Button } from "@/components/ui/button";
import { IconPlus } from "@tabler/icons-react";
import BillsTable from "@/features/bills/BillsTable";
import { AddBillDialog } from "@/features/bills/AddBillDialog";
import BillFilters, {
  type BillFiltersState,
} from "@/features/bills/BillFilters";
import { EditBillDialog } from "@/features/bills/EditBillDialog";
import type { Bill } from "@/types";
import { startOfToday } from "date-fns";

const defaultFilters: BillFiltersState = {
  payment_status: "all",
  search: "",
};

function isOverdue(bill: Bill): boolean {
  if (bill.is_paid || !bill.due_date) return false;
  const due = new Date(bill.due_date);
  return due < startOfToday();
}

export function BillsPageClient({ initialBills }: { initialBills: Bill[] | null }) {
  const { data: bills, isLoading } = useBills(undefined, initialBills);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [filters, setFilters] = useState<BillFiltersState>(defaultFilters);
  const [editBill, setEditBill] = useState<Bill | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const filteredBills = useMemo(() => {
    if (!bills) return [];
    let result = bills;

    if (filters.payment_status !== "all") {
      if (filters.payment_status === "paid") {
        result = result.filter((b) => b.is_paid);
      } else if (filters.payment_status === "overdue") {
        result = result.filter((b) => !b.is_paid && isOverdue(b));
      } else {
        result = result.filter((b) => !b.is_paid && !isOverdue(b));
      }
    }

    if (filters.search.trim()) {
      const q = filters.search.trim().toLowerCase();
      result = result.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          (b.category?.toLowerCase().includes(q)) ||
          (b.description?.toLowerCase().includes(q))
      );
    }

    return result;
  }, [bills, filters]);

  const handleEdit = (bill: Bill) => {
    setEditBill(bill);
    setIsEditDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-3xl font-bold">Bills</h1>
          <p className="text-muted-foreground">
            Manage your recurring and one-time bills
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <IconPlus className="mr-2 h-4 w-4" />
          Add Bill
        </Button>
      </div>

      <BillFilters filters={filters} setFilters={setFilters} />

      <BillsTable
        bills={filteredBills}
        isLoading={isLoading}
        onEdit={handleEdit}
      />

      <AddBillDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} />

      <EditBillDialog
        open={isEditDialogOpen}
        onOpenChange={(open) => {
          setIsEditDialogOpen(open);
          if (!open) setEditBill(null);
        }}
        bill={editBill}
      />
    </div>
  );
}
