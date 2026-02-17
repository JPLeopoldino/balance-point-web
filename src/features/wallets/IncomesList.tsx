"use client";

import type { Income } from "@/types";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { IconPencil, IconTrash } from "@tabler/icons-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useDeleteIncome } from "@/hooks/useIncomes";

interface IncomesListProps {
  incomes: Income[];
  onEdit: (income: Income) => void;
}

export function IncomesList({ incomes, onEdit }: IncomesListProps) {
  const deleteIncome = useDeleteIncome();

  if (!incomes.length) {
    return (
      <p className="text-muted-foreground py-8 text-center">
        No incomes yet. Add one to get started.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {incomes.map((income) => (
        <li
          key={income.id}
          className="flex items-center justify-between rounded-lg border p-4"
        >
          <div>
            <p className="font-medium">{income.name}</p>
            <p className="text-sm text-muted-foreground">
              $
              {income.amount.toLocaleString("en-US", {
                minimumFractionDigits: 2,
              })}
              {income.is_recurring && income.frequency && (
                <span> · {income.frequency}</span>
              )}
            </p>
            {income.next_date && (
              <p className="text-xs text-muted-foreground">
                Next: {format(new Date(income.next_date), "MMM dd, yyyy")}
              </p>
            )}
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onEdit(income)}
            >
              <IconPencil className="h-4 w-4" />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive"
                >
                  <IconTrash className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete income?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete &quot;{income.name}&quot;. This
                    action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    onClick={() => deleteIncome.mutate(income.id)}
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </li>
      ))}
    </ul>
  );
}
