"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"

export async function createMovement(formData: FormData) {
  const supabase = await createClient()
  
  const movement_type = formData.get("movement_type") as string
  const quantity = parseInt(formData.get("quantity") as string)
  const product_id = formData.get("product_id") as string
  const to_location = formData.get("to_location") as string || null
  const from_location = formData.get("from_location") as string || null
  const partner = formData.get("partner") as string || null

  // Simplified for MVP demo: bypass document creation since table is missing in user's schema

  // 2. Create Stock Movement
  const { data: movement, error: moveError } = await supabase
    .from('stock_movements')
    .insert([
      { 
        product_id, 
        quantity, 
        movement_type,
        to_location: movement_type === 'receipt' || movement_type === 'transfer' ? to_location : null,
        from_location: movement_type === 'delivery' || movement_type === 'transfer' ? from_location : null,
      }
    ])
    .select()
    .single()

  if (moveError) {
    return { error: moveError.message }
  }

  revalidatePath("/movements")
  revalidatePath("/dashboard")
  revalidatePath("/products")
  
  return { data: movement }
}

export async function getMovements() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("stock_movements")
    .select("*")

  if (error) {
    console.error("Error loading movements:", error)
    return { data: [], error: error.message }
  }

  return { data, error: null }
}
