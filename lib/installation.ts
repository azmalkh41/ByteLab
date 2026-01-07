// Helper to check installation status
export function isInstallationComplete(): boolean {
  if (typeof window === "undefined") return true

  const supabaseUrl = localStorage.getItem("supabase_url")
  const supabaseKey = localStorage.getItem("supabase_key")

  return !!(supabaseUrl && supabaseKey)
}

// Helper to save installation credentials
export function saveInstallationCredentials(supabaseUrl: string, supabaseKey: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem("supabase_url", supabaseUrl)
    localStorage.setItem("supabase_key", supabaseKey)
  }
}

// Helper to clear installation credentials
export function clearInstallationCredentials() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("supabase_url")
    localStorage.removeItem("supabase_key")
  }
}
