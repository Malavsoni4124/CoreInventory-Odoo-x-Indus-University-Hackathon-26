import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ttqobzcttugqyvophmje.supabase.co'
const supabaseKey = 'sb_publishable_u6OUGrdnNGIDSPO4JYdHEg_BxS_pafv'
const supabase = createClient(supabaseUrl, supabaseKey)

async function test() {
  console.log('Testing connection...')
  
  const { data: data1, error: err1 } = await supabase.from('product').select('*')
  console.log('product table: ', data1?.length, err1)
  
  const { data: data2, error: err2 } = await supabase.from('products').select('*')
  console.log('products table: ', data2?.length, err2)
}
test()
