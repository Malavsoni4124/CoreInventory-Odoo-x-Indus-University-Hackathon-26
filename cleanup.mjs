import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ttqobzcttugqyvophmje.supabase.co'
const supabaseKey = 'sb_publishable_u6OUGrdnNGIDSPO4JYdHEg_BxS_pafv'
const supabase = createClient(supabaseUrl, supabaseKey)

async function cleanup() {
  const { data: products, error: err1 } = await supabase.from('product').select('*')
  if (err1) {
    console.error('Error fetching products:', err1)
    return
  }

  console.log(`Found ${products.length} products total.`)

  // Keep track of which SKUs we've already seen to keep one and delete the rest
  const seenSkus = new Set()
  const duplicateIds = []

  for (const p of products) {
    if (seenSkus.has(p.sku)) {
      duplicateIds.push(p.id)
    } else {
      seenSkus.add(p.sku)
    }
  }

  console.log(`Found ${duplicateIds.length} duplicates to delete.`)

  if (duplicateIds.length > 0) {
    const { error: err2 } = await supabase
      .from('product')
      .delete()
      .in('id', duplicateIds)

    if (err2) {
      console.error('Error deleting duplicates:', err2)
    } else {
      console.log('Successfully deleted duplicates.')
    }
  }
}
cleanup()
