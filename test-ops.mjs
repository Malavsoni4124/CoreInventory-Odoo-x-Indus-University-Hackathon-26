import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ttqobzcttugqyvophmje.supabase.co'
const supabaseKey = 'sb_publishable_u6OUGrdnNGIDSPO4JYdHEg_BxS_pafv'
const supabase = createClient(supabaseUrl, supabaseKey)

async function testOperations() {
  console.log('Testing Operations for Hackathon Demo...')
  
  // 1. Get a product to attach the movement to
  const { data: products } = await supabase.from('product').select('*').limit(1)
  if (!products || products.length === 0) {
      console.log('No products found to test.')
      return
  }
  const pid = products[0].id
  console.log(`Using product: ${products[0].name} (${pid})`)

  // 2. Try to insert a receipt into documents
  const { data: doc, error: docErr } = await supabase
    .from('documents')
    .insert([{ document_type: 'receipt', status: 'done', partner: 'Vendor' }])
    .select()

  console.log('Document Insert:', docErr ? docErr : 'SUCCESS')

  // 3. Try to insert a stock movement
  const { data: move, error: moveErr } = await supabase
    .from('stock_movements')
    .insert([{ product_id: pid, quantity: 100, movement_type: 'receipt' }])
    .select()

  console.log('Stock Movement Insert:', moveErr ? moveErr : 'SUCCESS')
}

testOperations()
