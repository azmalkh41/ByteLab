"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react"

type Step = "supabase" | "admin" | "installing" | "complete" | "error"

export default function InstallationWizard() {
  const [step, setStep] = useState<Step>("supabase")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Supabase step
  const [supabaseUrl, setSupabaseUrl] = useState("")
  const [supabaseKey, setSupabaseKey] = useState("")

  // Admin step
  const [adminEmail, setAdminEmail] = useState("")
  const [adminPassword, setAdminPassword] = useState("")

  const handleSupabaseNext = () => {
    if (!supabaseUrl.trim() || !supabaseKey.trim()) {
      setError("Please fill in all Supabase details")
      return
    }

    if (!supabaseUrl.includes("supabase.co")) {
      setError("Invalid Supabase URL. It should contain 'supabase.co'")
      return
    }

    if (!supabaseKey.startsWith("sb_")) {
      setError("Invalid API key format. It should start with 'sb_'")
      return
    }

    setError("")
    setStep("admin")
  }

  const handleInstall = async () => {
    if (!adminEmail.trim() || !adminPassword.trim()) {
      setError("Please fill in all admin details")
      return
    }

    if (!adminEmail.includes("@")) {
      setError("Please enter a valid email address")
      return
    }

    if (adminPassword.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    setLoading(true)
    setStep("installing")
    setError("")

    try {
      console.log("[v0] Sending setup request...")

      const response = await fetch("/api/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          supabaseUrl,
          supabaseKey,
          adminEmail,
          adminPassword,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Installation failed")
      }

      console.log("[v0] Installation successful")

      localStorage.setItem("supabase_url", supabaseUrl)
      localStorage.setItem("supabase_key", supabaseKey)
      localStorage.setItem("installation_complete", "true")

      setStep("complete")

      // Redirect after 2 seconds
      setTimeout(() => {
        window.location.href = "/"
      }, 2000)
    } catch (err) {
      console.error("[v0] Installation error:", err)
      setError(err instanceof Error ? err.message : "Installation failed. Please try again.")
      setStep("error")
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-8 bg-gradient-to-br from-background to-background/80">
      <Card className="w-full max-w-md border border-border bg-card p-8 shadow-lg">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              ByteLab
            </span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Portfolio Setup</h1>
          <p className="text-muted-foreground">
            {step === "supabase" && "Step 1 of 2: Supabase Configuration"}
            {step === "admin" && "Step 2 of 2: Admin Account"}
            {step === "installing" && "Installing..."}
            {step === "complete" && "Installation Complete!"}
            {step === "error" && "Installation Error"}
          </p>
        </div>

        {/* Supabase Step */}
        {step === "supabase" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Supabase Project URL</label>
              <Input
                type="text"
                placeholder="https://xxxxx.supabase.co"
                value={supabaseUrl}
                onChange={(e) => setSupabaseUrl(e.target.value)}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Find this in your Supabase project Settings → Configuration → URL
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Supabase Publishable Key (Anon Key)
              </label>
              <Input
                type="text"
                placeholder="sb_publishable_xxxxx"
                value={supabaseKey}
                onChange={(e) => setSupabaseKey(e.target.value)}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Find this in Supabase Settings → Configuration → API Keys (Public/Anon Key)
              </p>
            </div>

            {error && (
              <div className="flex gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded text-sm text-destructive">
                <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <Button onClick={handleSupabaseNext} className="w-full" size="lg">
              Next
            </Button>
          </div>
        )}

        {/* Admin Step */}
        {step === "admin" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Admin Email</label>
              <Input
                type="email"
                placeholder="admin@example.com"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Admin Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground mt-2">Minimum 6 characters. Keep this secure!</p>
            </div>

            {error && (
              <div className="flex gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded text-sm text-destructive">
                <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setStep("supabase")
                  setError("")
                }}
                className="w-full"
                size="lg"
              >
                Back
              </Button>
              <Button onClick={handleInstall} disabled={loading} className="w-full" size="lg">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Installing...
                  </>
                ) : (
                  "Complete Setup"
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Installing Step */}
        {step === "installing" && (
          <div className="space-y-4 text-center">
            <div className="flex justify-center">
              <Loader2 className="h-12 w-12 text-blue-500 animate-spin" />
            </div>
            <div>
              <p className="text-foreground font-medium mb-2">Setting up your database...</p>
              <p className="text-sm text-muted-foreground">This may take a few moments</p>
            </div>
          </div>
        )}

        {/* Complete Step */}
        {step === "complete" && (
          <div className="space-y-4 text-center">
            <div className="flex justify-center">
              <CheckCircle2 className="h-12 w-12 text-green-500" />
            </div>
            <div>
              <p className="text-foreground font-medium mb-2">Installation Complete!</p>
              <p className="text-sm text-muted-foreground mb-4">Your portfolio is ready to go</p>
              <Button onClick={() => (window.location.href = "/")} className="w-full">
                Go to Portfolio
              </Button>
            </div>
          </div>
        )}

        {/* Error Step */}
        {step === "error" && (
          <div className="space-y-4">
            <div className="flex justify-center">
              <AlertCircle className="h-12 w-12 text-destructive" />
            </div>
            <div>
              <p className="text-foreground font-medium mb-2 text-center">Installation Failed</p>
              <p className="text-sm text-destructive text-center mb-4 break-words">{error}</p>
            </div>
            <Button
              onClick={() => {
                setStep("supabase")
                setError("")
                setSupabaseUrl("")
                setSupabaseKey("")
                setAdminEmail("")
                setAdminPassword("")
              }}
              className="w-full"
              size="lg"
            >
              Try Again
            </Button>
          </div>
        )}

        {/* Footer */}
        <p className="text-xs text-muted-foreground text-center mt-6">
          Your credentials are secure and stored only in your browser and Supabase
        </p>
      </Card>
    </div>
  )
}
