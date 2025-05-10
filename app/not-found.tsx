import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-900 px-4 text-center">
      <div className="space-y-6">
        <h1 className="text-6xl font-bold text-white">404</h1>
        <h2 className="text-3xl font-semibold text-white">Page Not Found</h2>
        <p className="text-lg text-slate-300 max-w-md mx-auto">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link href="/">
          <Button className="bg-blue-500 hover:bg-blue-600 mt-4">Return to Home</Button>
        </Link>
      </div>
    </div>
  )
}
