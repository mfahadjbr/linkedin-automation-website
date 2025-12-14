import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import { ChatbotWidget } from "@/components/chatbot-widget"
import { AuthProvider } from "@/hooks/auth/AuthContext"
import { LinkedInProvider } from "@/hooks/linkedin/LinkedInContext"
import { RouteGuard } from "@/components/RouteGuard"
import { AppLayout } from "@/components/AppLayout"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Linkedin Automation - Linkedin Automation Platform",
  description:
    "Linkedin Automation Platform",
  }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined" rel="stylesheet"/>
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet"/>
      </head>
      <body className={`${poppins.variable} font-sans`}>
        <AuthProvider>
          <LinkedInProvider>
            <RouteGuard>
              <AppLayout>
                <Suspense fallback={null}>{children}</Suspense>
              </AppLayout>
              <Analytics />
              <ChatbotWidget />
            </RouteGuard>
          </LinkedInProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
