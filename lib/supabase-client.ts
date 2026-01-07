import { createBrowserClient } from "@supabase/ssr"

let supabaseClient: ReturnType<typeof createBrowserClient> | null = null

export function getSupabaseClient() {
  if (typeof window === "undefined") {
    throw new Error("Supabase client can only be used in browser")
  }

  if (!supabaseClient) {
    const supabaseUrl = localStorage.getItem("supabase_url")
    const supabaseKey = localStorage.getItem("supabase_key")

    if (!supabaseUrl || !supabaseKey) {
      throw new Error("Supabase credentials not found. Please run installation.")
    }

    supabaseClient = createBrowserClient(supabaseUrl, supabaseKey)
  }

  return supabaseClient
}
