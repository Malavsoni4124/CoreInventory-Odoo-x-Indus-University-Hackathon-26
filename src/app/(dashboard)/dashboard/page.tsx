import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Inbox, Truck, RefreshCcw, AlertTriangle, Layers, History } from "lucide-react";
import { getDashboardStats } from "@/app/actions/dashboard";
import { getMovements } from "@/app/actions/movements";

export default async function DashboardPage() {
  const stats = await getDashboardStats();
  const { data: movements } = await getMovements();
  
  const recentReceipts = movements?.filter(m => m.movement_type === 'receipt').slice(0, 5) || [];
  const recentDeliveries = movements?.filter(m => m.movement_type === 'delivery').slice(0, 5) || [];

  return (
    <div className="flex flex-col gap-8">
      {/* Top Bar Area */}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your inventory operations</p>
      </div>

      {/* Statistics Cards Section */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-card/60 backdrop-blur-md border border-border/50 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground/70" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{stats.totalProducts}</div>
          </CardContent>
        </Card>
        
        <Card className="bg-card/60 backdrop-blur-md border border-border/50 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Net Stock Units</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground/70" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{stats.totalStockUnits}</div>
          </CardContent>
        </Card>

        <Card className="bg-destructive/10 backdrop-blur-md border border-destructive/20 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-destructive">Low Stock Items</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-destructive">{stats.lowStockItems}</div>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-md border border-border/50 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Receipts</CardTitle>
            <Inbox className="h-4 w-4 text-muted-foreground/70" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{stats.pendingReceipts}</div>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-md border border-border/50 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Deliveries</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground/70" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{stats.pendingDeliveries}</div>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-md border border-border/50 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Internal Transfers</CardTitle>
            <RefreshCcw className="h-4 w-4 text-muted-foreground/70" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{stats.pendingTransfers}</div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Panels */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="col-span-1 bg-card/60 backdrop-blur-md border-border/50 shadow-lg">
          <CardHeader className="border-b border-border/40 pb-4 mb-4">
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <Inbox className="h-5 w-5 text-blue-500/80"/> 
              Recent Receipts
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentReceipts.length === 0 ? (
               <div className="flex h-[150px] items-center justify-center text-sm text-muted-foreground">
                 No recent receipts.
               </div>
            ) : (
                <div className="space-y-4">
                  {recentReceipts.map(r => (
                    <div key={r.id} className="flex items-center justify-between border-b border-border/30 pb-3 last:border-0 last:pb-0 hover:bg-muted/20 p-2 rounded-lg transition-colors">
                      <div className="flex flex-col gap-1">
                        <span className="font-medium text-sm">{(r as any).product?.name}</span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <History className="h-3 w-3" />
                          {new Date(r.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="font-semibold text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full text-sm">
                        +{r.quantity} {(r as any).product?.unit}
                      </div>
                    </div>
                  ))}
                </div>
            )}
          </CardContent>
        </Card>
        
        <Card className="col-span-1 bg-card/60 backdrop-blur-md border-border/50 shadow-lg">
          <CardHeader className="border-b border-border/40 pb-4 mb-4">
             <CardTitle className="text-lg font-medium flex items-center gap-2">
               <Truck className="h-5 w-5 text-green-500/80"/> 
               Recent Deliveries
             </CardTitle>
          </CardHeader>
          <CardContent>
             {recentDeliveries.length === 0 ? (
               <div className="flex h-[150px] items-center justify-center text-sm text-muted-foreground">
                 No recent deliveries.
               </div>
            ) : (
                <div className="space-y-4">
                  {recentDeliveries.map(d => (
                    <div key={d.id} className="flex items-center justify-between border-b border-border/30 pb-3 last:border-0 last:pb-0 hover:bg-muted/20 p-2 rounded-lg transition-colors">
                      <div className="flex flex-col gap-1">
                        <span className="font-medium text-sm">{(d as any).product?.name}</span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <History className="h-3 w-3" />
                          {new Date(d.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="font-semibold text-green-500 bg-green-500/10 px-3 py-1 rounded-full text-sm">
                        -{d.quantity} {(d as any).product?.unit}
                      </div>
                    </div>
                  ))}
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
