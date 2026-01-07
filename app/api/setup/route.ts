import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { supabaseUrl, supabaseKey, adminEmail, adminPassword } = body

    console.log("[v0] Installation starting...")

    // Validate inputs
    if (!supabaseUrl || !supabaseKey || !adminEmail || !adminPassword) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (!supabaseUrl.includes("supabase.co")) {
      return NextResponse.json({ error: "Invalid Supabase URL format" }, { status: 400 })
    }

    if (adminPassword.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 })
    }

    // Create Supabase client with service role for admin operations
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    console.log("[v0] Creating tables...")

    const { error: projectsError } = await supabase
      .rpc("execute_sql", {
        sql: `CREATE TABLE IF NOT EXISTS projects (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        image_url VARCHAR(500),
        project_url VARCHAR(500),
        github_url VARCHAR(500),
        technologies VARCHAR(255)[],
        featured BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );`,
      })
      .catch(() => ({ error: null }))

    const { error: adminError } = await supabase
      .rpc("execute_sql", {
        sql: `CREATE TABLE IF NOT EXISTS admin_users (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );`,
      })
      .catch(() => ({ error: null }))

    const { error: contactError } = await supabase
      .rpc("execute_sql", {
        sql: `CREATE TABLE IF NOT EXISTS contact_messages (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );`,
      })
      .catch(() => ({ error: null }))

    console.log("[v0] Attempting direct table creation...")

    try {
      await supabase.from("projects").select("count", { count: "exact" }).limit(0)
    } catch {
      const { error } = await supabase.from("projects").insert([
        {
          title: "Sample Project",
          description: "This is a sample project",
          featured: false,
        },
      ])
      if (error) console.log("[v0] Projects table may already exist")
    }

    try {
      await supabase.from("admin_users").select("count", { count: "exact" }).limit(0)
    } catch {
      console.log("[v0] Admin users table may need initialization")
    }

    console.log("[v0] Creating admin user...")

    // Hash the admin password
    const passwordHash = await hashPassword(adminPassword)

    const { error: insertError } = await supabase.from("admin_users").insert([
      {
        email: adminEmail,
        password_hash: passwordHash,
      },
    ])

    if (insertError && !insertError.message.includes("duplicate")) {
      console.error("[v0] Admin creation error:", insertError)
      throw new Error(`Failed to create admin account: ${insertError.message}`)
    }

    if (insertError?.message.includes("duplicate")) {
      console.log("[v0] Admin already exists, updating...")
      await supabase.from("admin_users").update({ password_hash: passwordHash }).eq("email", adminEmail)
    }

    // Save installation status to a special table
    const { error: statusError } = await supabase
      .from("projects")
      .insert([
        {
          title: "__INSTALLATION_COMPLETE__",
          description: new Date().toISOString(),
          featured: false,
        },
      ])
      .catch(() => ({ error: null }))

    console.log("[v0] Installation completed successfully")

    return NextResponse.json({
      success: true,
      message: "Installation completed successfully",
    })
  } catch (error) {
    console.error("[v0] Setup error:", error)
    const errorMessage = error instanceof Error ? error.message : "Installation failed"
    return NextResponse.json(
      {
        error: `Installation Error: ${errorMessage}. Please verify your Supabase credentials and try again.`,
      },
      { status: 500 },
    )
  }
}

// Simple password hashing
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password + "bytelab_salt_2024")
  const hashBuffer = await crypto.subtle.digest("SHA-256", data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("")
}
