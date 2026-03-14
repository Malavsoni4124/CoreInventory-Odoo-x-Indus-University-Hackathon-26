"use server"

import { createClient } from "@/lib/supabase/server"

export async function getDashboardStats() {
  const supabase = await createClient()

  // 1. Total Products
  const { count: totalProducts } = await supabase
    .from('product')
    .select('*', { count: 'exact', head: true })

  // 2. Net Stock Movements (Total Units) -> Simple sum of incoming - outgoing
  // Since we don't have a single "global stock" column we sum adjustments/receipts - deliveries
  // Wait, stock_movements is just +qty. The effect depends on the type.
  // Actually, calculating net stock dynamically without a summary table can be slow.
  // We'll calculate it by summing qty where to_location is not null (incoming) - from_location not null (outgoing)
  // For MVP: Let's fetch all movements and sum.
  const { data: movements } = await supabase
    .from('stock_movements')
    .select('quantity, movement_type')

  let totalStockUnits = 0;

  if (movements) {
    movements.forEach(m => {
      // Simplified MVP logic:
      // Receipt = +
      // Delivery = -
      // Transfer = 0 net
      // Adjustment = + or - based on quantity sign
      if (m.movement_type === 'receipt') totalStockUnits += m.quantity;
      if (m.movement_type === 'delivery') totalStockUnits -= m.quantity;
      if (m.movement_type === 'adjustment') totalStockUnits += m.quantity;
    });
  }

  // 3. Low Stock Items calculation
  const { data: products } = await supabase
    .from('product')
    .select('id, reorder_level')

  let lowStockItems = 0;

  if (products && movements) {
    products.forEach(p => {
      let stock = 0;
      movements.forEach((m: any) => {
        if (m.product_id === p.id) {
          if (m.movement_type === 'receipt') stock += m.quantity;
          if (m.movement_type === 'delivery') stock -= m.quantity;
          if (m.movement_type === 'adjustment') stock += m.quantity;
        }
      });
      // A product is low stock if current stock is at or below reorder level.
      if (stock <= (p.reorder_level || 0)) {
        lowStockItems++;
      }
    });
  }

  // 4. Pending Documents (We use 'done' currently for all, so let's mock pending for UI)
  const { count: pendingReceiptsCount } = await supabase
    .from('documents')
    .select('*', { count: 'exact', head: true })
    .eq('document_type', 'receipt')
    .eq('status', 'draft')

  const { count: pendingDeliveriesCount } = await supabase
    .from('documents')
    .select('*', { count: 'exact', head: true })
    .eq('document_type', 'delivery_order')
    .eq('status', 'draft')

  const { count: pendingTransfersCount } = await supabase
    .from('documents')
    .select('*', { count: 'exact', head: true })
    .eq('document_type', 'internal_transfer')
    .eq('status', 'draft')

  return {
    totalProducts: totalProducts || 0,
    totalStockUnits,
    lowStockItems, // Updated!
    pendingReceipts: pendingReceiptsCount || 0,
    pendingDeliveries: pendingDeliveriesCount || 0,
    pendingTransfers: pendingTransfersCount || 0,
  }
}
