"use client";

import { useState, useEffect } from "react";
import type { Bill } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { usePayBill } from "@/hooks/useBills";
import { useAccounts } from "@/hooks/useAccounts";

const NO_DEDUCTION_VALUE = "__none__";

export function MarkAsPaidDialog({
  bill,
  open,
  onOpenChange,
}: {
  bill: Bill | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [selectedAccountId, setSelectedAccountId] = useState<string>(NO_DEDUCTION_VALUE);
  const payBill = usePayBill();
  const { data: accounts } = useAccounts();
  const activeAccounts = accounts?.filter((a) => a.is_active) ?? [];

  useEffect(() => {
    if (open) {
      setSelectedAccountId(NO_DEDUCTION_VALUE);
    }
  }, [open]);

  const handleSubmit = () => {
    if (!bill) return;
    payBill.mutate(
      {
        billId: bill.id,
        ...(selectedAccountId &&
          selectedAccountId !== NO_DEDUCTION_VALUE && {
            accountId: selectedAccountId,
          }),
      },
      {
        onSuccess: () => {
          onOpenChange(false);
        },
      }
    );
  };

  if (!bill) return null;

  const amountFormatted = Number(bill.amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Mark as paid</DialogTitle>
          <DialogDescription>
            Mark &quot;{bill.name}&quot; (${amountFormatted}) as paid.
            Optionally deduct the amount from an account.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="pay-account">Deduct from account</Label>
            <Select
              value={selectedAccountId}
              onValueChange={setSelectedAccountId}
            >
              <SelectTrigger id="pay-account" className="w-full">
                <SelectValue placeholder="No deduction" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NO_DEDUCTION_VALUE}>
                  No deduction
                </SelectItem>
                {activeAccounts.map((acc) => (
                  <SelectItem key={acc.id} value={acc.id}>
                    {acc.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-muted-foreground text-xs">
              Leave as &quot;No deduction&quot; to only mark the bill paid
              without affecting any account balance.
            </p>
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={payBill.isPending}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={payBill.isPending}
          >
            {payBill.isPending ? "Marking…" : "Mark as paid"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
