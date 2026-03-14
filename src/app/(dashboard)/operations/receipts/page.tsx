import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Inbox } from "lucide-react";
import Link from "next/link";
import { getProducts } from "@/app/actions/products";
import { ReceiptForm } from "./receipt-form";

export default async function ReceiptsPage() {
  const { data: products } = await getProducts();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Link href="/operations">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Inbox className="h-6 w-6 text-blue-500" />
            Receipts (Incoming Stock)
          </h1>
          <p className="text-muted-foreground">Receive new stock from vendors into your warehouse.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Create Receipt</CardTitle>
          </CardHeader>
          <CardContent>
            <ReceiptForm products={products || []} />
          </CardContent>
        </Card>

        {/* We can add a list of recent receipts here later */}
      </div>
    </div>
  );
}
