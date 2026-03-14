import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { getProducts } from "@/app/actions/products";
import { TransferForm } from "./transfer-form";

export default async function TransfersPage() {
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
            <RefreshCcw className="h-6 w-6 text-orange-500" />
            Internal Transfers
          </h1>
          <p className="text-muted-foreground">Move stock between different locations.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Create Transfer</CardTitle>
          </CardHeader>
          <CardContent>
            <TransferForm products={products || []} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
