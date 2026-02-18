"use client";

import { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  type ColumnDef,
  flexRender,
} from "@tanstack/react-table";
import type { Bill } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { format, startOfToday } from "date-fns";
import {
  IconDotsVertical,
  IconCheck,
  IconX,
  IconClock,
  IconArrowUp,
  IconArrowDown,
  IconArrowsSort,
} from "@tabler/icons-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { usePayBill, useUnpayBill, useDeleteBill } from "@/hooks/useBills";
import { useAccounts } from "@/hooks/useAccounts";

const NO_DEDUCTION_VALUE = "__none__";

const badgeButtonClass =
  "cursor-pointer hover:opacity-90 transition-opacity inline-flex items-center";

function BillStatusBadge({ bill }: { bill: Bill }) {
  const [open, setOpen] = useState(false);
  const [selectedAccountId, setSelectedAccountId] =
    useState<string>(NO_DEDUCTION_VALUE);
  const payBill = usePayBill();
  const unpayBill = useUnpayBill();
  const { data: accounts } = useAccounts();
  const activeAccounts = accounts?.filter((a) => a.is_active) ?? [];

  const isPaid = bill.is_paid;
  const isOverdue =
    !isPaid &&
    bill.due_date &&
    new Date(bill.due_date) < startOfToday();

  const handleOpenChange = (next: boolean) => {
    if (next) setSelectedAccountId(NO_DEDUCTION_VALUE);
    setOpen(next);
  };

  const handleConfirmPay = () => {
    setOpen(false);
    payBill.mutate({
      billId: bill.id,
      ...(selectedAccountId &&
        selectedAccountId !== NO_DEDUCTION_VALUE && {
          accountId: selectedAccountId,
        }),
    });
  };

  if (isPaid) {
    return (
      <Badge
        className={`bg-green-600 ${badgeButtonClass}`}
        asChild
      >
        <button
          type="button"
          onClick={() => unpayBill.mutate(bill.id)}
          disabled={unpayBill.isPending}
        >
          <IconCheck className="mr-1 h-3 w-3" /> Paid
        </button>
      </Badge>
    );
  }

  const unpaidBadge = isOverdue ? (
    <Badge className={`bg-amber-600 ${badgeButtonClass}`}>
      <IconClock className="mr-1 h-3 w-3" /> Overdue
    </Badge>
  ) : (
    <Badge variant="destructive" className={badgeButtonClass}>
      <IconX className="mr-1 h-3 w-3" /> Unpaid
    </Badge>
  );

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <button type="button" className="cursor-pointer">
          {unpaidBadge}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-72" align="start">
        <div className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor={`pay-account-${bill.id}`}>Deduct from account</Label>
            <Select
              value={selectedAccountId}
              onValueChange={setSelectedAccountId}
            >
              <SelectTrigger id={`pay-account-${bill.id}`} className="w-full">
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
          <Button onClick={handleConfirmPay} className="w-full" size="sm">
            Mark as paid
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function BillRowActions({
  bill,
  onEdit,
}: {
  bill: Bill;
  onEdit: (bill: Bill) => void;
}) {
  const deleteBill = useDeleteBill();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <IconDotsVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onEdit(bill)}>Edit</DropdownMenuItem>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <DropdownMenuItem
              className="text-destructive"
              onSelect={(e) => e.preventDefault()}
            >
              Delete
            </DropdownMenuItem>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete bill?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete &quot;{bill.name}&quot;. This action
                cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                onClick={() => deleteBill.mutate(bill.id)}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function BillsTable({
  bills,
  isLoading,
  onEdit,
}: {
  bills: Bill[];
  isLoading: boolean;
  onEdit: (bill: Bill) => void;
}) {
  const columns: ColumnDef<Bill>[] = [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      accessorKey: "amount",
      header: "Amount",
      enableSorting: true,
      cell: ({ row }) => {
        const amount = Number(row.getValue("amount"));
        return (
          <span className="font-medium">
            ${amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </span>
        );
      },
    },
    {
      accessorKey: "category",
      header: "Category",
      enableSorting: true,
      cell: ({ row }) => {
        const category = row.getValue("category") as string | null;
        return category ? (
          <Badge variant="secondary">{category}</Badge>
        ) : (
          <span className="text-muted-foreground">—</span>
        );
      },
    },
    {
      accessorKey: "due_date",
      header: "Due Date",
      enableSorting: true,
      cell: ({ row }) => {
        const dueDate = row.getValue("due_date") as string | null;
        return dueDate
          ? format(new Date(dueDate), "MMM dd, yyyy")
          : "—";
      },
    },
    {
      accessorKey: "is_recurring",
      header: "Type",
      enableSorting: true,
      cell: ({ row }) => {
        const isRecurring = row.getValue("is_recurring") as boolean;
        return (
          <Badge variant={isRecurring ? "default" : "outline"}>
            {isRecurring ? "Recurring" : "One-time"}
          </Badge>
        );
      },
    },
    {
      id: "status",
      header: "Status",
      cell: ({ row }) => <BillStatusBadge bill={row.original} />,
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <BillRowActions bill={row.original} onEdit={onEdit} />
      ),
    },
  ];

  const table = useReactTable({
    data: bills,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      sorting: [{ id: "due_date", desc: false }],
    },
  });

  if (isLoading) {
    return <div className="text-muted-foreground">Loading bills...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  const sortDir = header.column.getIsSorted();
                  return (
                    <TableHead key={header.id}>
                      <div
                        className={
                          canSort
                            ? "flex items-center gap-1 cursor-pointer select-none hover:opacity-80"
                            : ""
                        }
                        onClick={header.column.getToggleSortingHandler()}
                        onKeyDown={(e) =>
                          canSort &&
                          (e.key === "Enter" || e.key === " ") &&
                          header.column.getToggleSortingHandler()?.(e)
                        }
                        role={canSort ? "button" : undefined}
                        tabIndex={canSort ? 0 : undefined}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {canSort && (
                          <span className="inline-flex">
                            {sortDir === "asc" ? (
                              <IconArrowUp className="h-4 w-4" />
                            ) : sortDir === "desc" ? (
                              <IconArrowDown className="h-4 w-4" />
                            ) : (
                              <IconArrowsSort className="h-4 w-4 opacity-50" />
                            )}
                          </span>
                        )}
                      </div>
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No bills found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-end space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
