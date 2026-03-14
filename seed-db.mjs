import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ttqobzcttugqyvophmje.supabase.co'
const supabaseKey = 'sb_publishable_u6OUGrdnNGIDSPO4JYdHEg_BxS_pafv'
const supabase = createClient(supabaseUrl, supabaseKey)

async function seed() {
  const products = [
    { name: 'Steel Rod', sku: 'STL001', category: 'Raw Material', unit: 'Pieces', reorder_level: 10 },
    { name: 'Iron Sheet', sku: 'IRN002', category: 'Raw Material', unit: 'Pieces', reorder_level: 10 },
    { name: 'Aluminum Pipe', sku: 'ALP003', category: 'Raw Material', unit: 'Pieces', reorder_level: 10 },
    { name: 'Wooden Panel', sku: 'WDP004', category: 'Raw Material', unit: 'Pieces', reorder_level: 10 },
    { name: 'Plastic Cap', sku: 'PLC005', category: 'Raw Material', unit: 'Pieces', reorder_level: 10 },
  ]

  const { data, error } = await supabase.from('product').insert(products).select()
  console.log('Inserted:', data?.length)
  if (error) console.log('Error:', error)
}
seed()
