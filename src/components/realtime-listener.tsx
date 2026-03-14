"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

export function RealtimeListener() {
  const router = useRouter()

  useEffect(() => {
    const supabase = createClient()

    // Listen to all inserts/updates/deletes on stock_movements
    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
        },
        (payload) => {
          console.log('Realtime update received!', payload)
          // Refresh the current route to fetch new server-side data
          router.refresh()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [router])

  return null // This acts purely as a logic component
}
