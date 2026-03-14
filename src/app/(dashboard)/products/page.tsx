import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProducts } from "@/app/actions/products";
import { ProductTable } from "./product-table";
import { AddProductDialog } from "./add-product-dialog";

export default async function ProductsPage() {
  const { data } = await getProducts();
  const products = data || [];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Products</h1>
          <p className="text-muted-foreground">Manage your inventory catalog.</p>
        </div>
        <AddProductDialog />
      </div>

      <Card className="bg-card/60 backdrop-blur-md shadow-sm border border-border/50">
        <CardContent className="p-0">
          <ProductTable data={products} />
        </CardContent>
      </Card>
    </div>
  );
}
