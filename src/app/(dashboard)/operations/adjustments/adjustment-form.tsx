"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { createMovement } from "@/app/actions/movements"
import { toast } from "sonner"

interface Product {
  id: string
  name: string
  sku: string
}

export function AdjustmentForm({ products }: { products: Product[] }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)
    
    // Add extra required fields for Adjustments
    formData.append("movement_type", "adjustment")

    // If quantity is negative, it's realistically a loss (like delivery but adjustment type)
    // If positive, it's a gain (like receipt but adjustment type)
    // The DB schema allows quantity integer and handles it via get_current_stock logic.

    const result = await createMovement(formData)
    
    if (result.error) {
      setError(result.error)
      toast.error("Failed to process adjustment")
      setLoading(false)
      return
    }

    toast.success("Adjustment processed successfully")
    setLoading(false)
    router.refresh()
    const form = document.getElementById('adjustment-form') as HTMLFormElement
    form?.reset()
  }

  return (
    <form id="adjustment-form" action={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="product_id">Product</Label>
        <Select name="product_id" required>
          <SelectTrigger>
            <SelectValue placeholder="Select a product" />
          </SelectTrigger>
          <SelectContent>
            {products.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name} ({p.sku})
              </SelectItem>
            ))}
            {products.length === 0 && (
              <SelectItem value="none" disabled>No products available</SelectItem>
            )}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="quantity">Adjustment Quantity (+/-)</Label>
        <Input id="quantity" name="quantity" type="number" required placeholder="e.g. 5 or -2" />
        <p className="text-xs text-muted-foreground">Use negative numbers for lost/damaged stock.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="partner">Reason / Note</Label>
        <Input id="partner" name="partner" placeholder="Damaged goods" />
      </div>

      {error && (
        <div className="text-sm font-medium text-destructive">{error}</div>
      )}

      <Button type="submit" disabled={loading || products.length === 0}>
        {loading ? "Processing..." : "Validate Adjustment"}
      </Button>
    </form>
  )
}
