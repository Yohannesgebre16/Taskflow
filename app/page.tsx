import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl">TaskFlow</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Button>
            <Link href="/dashboard">Go to Dashboard</Link>
          </Button>
          <Button variant="outline">
            <Link href="/login">Login</Link>
          </Button>
          <Button variant="outline">
            <Link href="/register">Register</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
