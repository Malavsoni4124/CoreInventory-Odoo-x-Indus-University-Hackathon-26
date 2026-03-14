import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MoveHistoryTable } from "./move-history-table";
import { getMovements } from "@/app/actions/movements";

export default async function MoveHistoryPage() {
  const { data: movements, error } = await getMovements();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Move History</h1>
          <p className="text-muted-foreground">Ledger of all stock movements.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Movement Ledger</CardTitle>
        </CardHeader>
        <CardContent>
          {error ? (
            <div className="text-sm text-destructive font-medium p-4 border border-destructive/20 rounded-md bg-destructive/10">
              Error loading movements: {error}
            </div>
          ) : (
            <MoveHistoryTable data={movements || []} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
