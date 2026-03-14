import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'

const envContent = fs.readFileSync(path.resolve('.env.local'), 'utf-8')
const env = {}
envContent.split('\n').forEach(line => {
  const [key, ...vals] = line.split('=')
  if (key && vals.length > 0) {
    env[key.trim()] = vals.join('=').trim()
  }
})

const supabaseUrl = env['NEXT_PUBLIC_SUPABASE_URL']
const supabaseKey = env['NEXT_PUBLIC_SUPABASE_ANON_KEY']

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing supabase credentials in env variable")
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function testFetch() {
  console.log("Fetching products from Supabase (table 'product')...")
  const { data, error } = await supabase.from('product').select('*').limit(5)
  if (error) {
    console.error("Error fetching data:", error)
  } else {
    console.log("Successfully fetched data:")
    console.log(data)
  }
}

testFetch()
