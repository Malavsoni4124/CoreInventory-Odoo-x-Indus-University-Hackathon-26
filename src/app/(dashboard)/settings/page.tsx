"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useTheme } from "next-themes";
import { deleteAccount } from "@/app/actions/deleteAccount";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  const supabase = createClient();
  const { theme, setTheme } = useTheme();

  // Profile State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");
  const [loadingProfile, setLoadingProfile] = useState(false);

  // Security State
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loadingSecurity, setLoadingSecurity] = useState(false);

  // Preferences State
  const [emailNotifs, setEmailNotifs] = useState(true);

  useEffect(() => {
    async function getUserData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setEmail(user.email || "");
        setFullName(user.user_metadata?.full_name || "");
        setUserId(user.id);
      }
    }
    getUserData();
  }, [supabase]);

  const handleUpdateProfile = async () => {
    setLoadingProfile(true);
    const { error } = await supabase.auth.updateUser({
      data: { full_name: fullName }
    });
    
    setLoadingProfile(false);
    if (error) {
      alert(error.message);
    } else {
      alert("Profile updated successfully!");
    }
  };

  const handleUpdatePassword = async () => {
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    setLoadingSecurity(true);
    const { error } = await supabase.auth.updateUser({
      password: newPassword
    });
    setLoadingSecurity(false);
    
    if (error) {
      alert(error.message);
    } else {
      alert("Password updated successfully!");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account preferences and security.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Profile Settings */}
        <Card className="bg-card/60 backdrop-blur-md shadow-sm border border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">Profile Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Full Name</label>
              <Input
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="bg-input/50 focus-visible:ring-primary/50"
              />
            </div>
            <div className="space-y-2">
               <label className="text-sm font-medium text-muted-foreground">Email</label>
              <Input
                placeholder="Email address"
                value={email}
                disabled
                readOnly
                className="bg-input/20 cursor-not-allowed opacity-70"
              />
              <p className="text-xs text-muted-foreground mt-1">Email cannot be changed directly.</p>
            </div>
            <Button onClick={handleUpdateProfile} disabled={loadingProfile}>
              {loadingProfile ? "Saving..." : "Save Profile"}
            </Button>
          </CardContent>
        </Card>

        {/* Security / Password */}
        <Card className="bg-card/60 backdrop-blur-md shadow-sm border border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">Account Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
               <label className="text-sm font-medium text-muted-foreground">New Password</label>
              <Input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="bg-input/50 focus-visible:ring-primary/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Confirm Password</label>
              <Input
                type="password"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="bg-input/50 focus-visible:ring-primary/50"
              />
            </div>
             <Button 
                onClick={handleUpdatePassword} 
                disabled={loadingSecurity || !newPassword}
                variant="secondary"
             >
              {loadingSecurity ? "Updating..." : "Update Password"}
            </Button>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="bg-card/60 backdrop-blur-md shadow-sm border border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                 <p className="font-medium">Dark Mode</p>
                 <p className="text-sm text-muted-foreground">Toggle application theme</p>
              </div>
              <Switch 
                 checked={theme === 'dark'} 
                 onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
              />
            </div>

             <div className="flex items-center justify-between">
              <div>
                 <p className="font-medium">Email Notifications</p>
                 <p className="text-sm text-muted-foreground">Receive system alerts</p>
              </div>
              <Switch 
                 checked={emailNotifs} 
                 onCheckedChange={setEmailNotifs}
              />
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="bg-destructive/5 backdrop-blur-md shadow-sm border border-destructive/20">
          <CardHeader>
            <CardTitle className="text-lg text-destructive">Danger Zone</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <p className="text-sm text-muted-foreground">
               Permanently delete your account and all associated data. This action cannot be undone.
             </p>
             <div className="flex gap-4 pt-2">
               <form action={userId ? deleteAccount.bind(null, userId) : undefined}>
                  <button
                    type="submit"
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                    disabled={!userId}
                  >
                    Delete Account
                  </button>
               </form>
             </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
