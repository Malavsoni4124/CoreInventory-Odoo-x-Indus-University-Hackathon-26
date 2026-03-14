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

export function DeliveryForm({ products }: { products: Product[] }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)
    
    // Add extra required fields for Deliveries
    formData.append("movement_type", "delivery")

    const result = await createMovement(formData)
    
    if (result.error) {
      setError(result.error)
      toast.error("Failed to process delivery")
      setLoading(false)
      return
    }

    toast.success("Delivery processed successfully")
    setLoading(false)
    router.refresh()
    const form = document.getElementById('delivery-form') as HTMLFormElement
    form?.reset()
  }

  return (
    <form id="delivery-form" action={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="partner">Customer</Label>
        <Input id="partner" name="partner" placeholder="John Doe" required />
      </div>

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
        <Label htmlFor="quantity">Quantity to Deliver</Label>
        <Input id="quantity" name="quantity" type="number" min="1" required />
      </div>

      {error && (
        <div className="text-sm font-medium text-destructive">{error}</div>
      )}

      <Button type="submit" disabled={loading || products.length === 0}>
        {loading ? "Processing..." : "Validate Delivery"}
      </Button>
    </form>
  )
}
