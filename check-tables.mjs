import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ttqobzcttugqyvophmje.supabase.co'
const supabaseKey = 'sb_publishable_u6OUGrdnNGIDSPO4JYdHEg_BxS_pafv'
const supabase = createClient(supabaseUrl, supabaseKey)

async function checkTables() {
  // Try querying Product with a capital P
  const { data: data1, error: err1 } = await supabase.from('Product').select('*')
  console.log('Product (capital P) table:', data1?.length, err1)
  
  if (data1 && data1.length > 0) {
      console.log('Sample data:', data1[0])
  }

  // Also query the lowercase one we inserted into earlier just to see what happened to it
  const { data: data2, error: err2 } = await supabase.from('product').select('*')
  console.log('product (lowercase) table:', data2?.length, err2)
}
checkTables()
