import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Truck } from "lucide-react";
import Link from "next/link";
import { getProducts } from "@/app/actions/products";
import { DeliveryForm } from "./delivery-form";

export default async function DeliveriesPage() {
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
            <Truck className="h-6 w-6 text-green-500" />
            Delivery Orders
          </h1>
          <p className="text-muted-foreground">Ship stock out to customers from your warehouse.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Create Delivery Order</CardTitle>
          </CardHeader>
          <CardContent>
            <DeliveryForm products={products || []} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
