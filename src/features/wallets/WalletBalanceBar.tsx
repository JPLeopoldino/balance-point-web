"use client";

interface WalletBalanceBarProps {
  totalMoney: number;
  availableMoney: number;
}

export function WalletBalanceBar({
  totalMoney,
  availableMoney,
}: WalletBalanceBarProps) {
  const committed = Math.max(0, totalMoney - availableMoney);
  const total = totalMoney;
  const availablePct = total > 0 ? (availableMoney / total) * 100 : 0;
  const committedPct = total > 0 ? (committed / total) * 100 : 0;

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>Total balance</span>
        <span className="font-medium text-foreground">
          $
          {total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </span>
      </div>
      <div className="flex h-8 w-full overflow-hidden rounded-md border bg-muted/50">
        {total > 0 && (
          <>
            <div
              className="bg-green-600 shrink-0 transition-all"
              style={{ width: `${availablePct}%` }}
              title={`Available: $${availableMoney.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
            />
            <div
              className="bg-blue-600 shrink-0 transition-all"
              style={{ width: `${committedPct}%` }}
              title={`Committed: $${committed.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
            />
          </>
        )}
      </div>
      <div className="flex gap-4 text-xs text-muted-foreground">
        <span>
          Available: $
          {availableMoney.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </span>
        <span>
          Committed: $
          {committed.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </span>
      </div>
    </div>
  );
}
