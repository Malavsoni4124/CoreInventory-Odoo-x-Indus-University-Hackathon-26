import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function ProfilePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
        <p className="text-muted-foreground">Manage your account information.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">Email</p>
            <p className="font-medium">{user?.email || "Not logged in"}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">User ID</p>
            <p className="font-mono text-xs text-muted-foreground">{user?.id || "N/A"}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
