"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"

export async function getProducts() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("product")
    .select("*")

  if (error) {
    console.error("Error fetching products:", error)
    return { data: [], error: error.message }
  }

  return { data, error: null }
}

export async function createProduct(formData: FormData) {
  const supabase = await createClient()

  const productData = {
    name: formData.get("name") as string,
    sku: formData.get("sku") as string,
    category: formData.get("category") as string,
    unit: (formData.get("unit") as string) || "Units",
    reorder_level: parseInt(formData.get("reorder_level") as string) || 0,
  }

  const { data, error } = await supabase
    .from("product")
    .insert([productData])
    .select()
    .single()

  if (error) {
    console.error("Error creating product:", error)
    return { error: error.message }
  }

  revalidatePath("/products")

  return { data, error: null }
}