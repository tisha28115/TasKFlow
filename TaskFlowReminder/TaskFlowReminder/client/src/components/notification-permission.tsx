import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bell } from "lucide-react";

export default function NotificationPermission() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "default") {
        setShow(true);
      }
    }
  }, []);

  const requestPermission = async () => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        setShow(false);
        new Notification("Notifications Enabled!", {
          body: "You will now receive alerts for high-priority tasks.",
          icon: "/favicon.ico",
        });
      }
    }
  };

  if (!show) return null;

  return (
    <Card className="fixed top-5 right-5 z-[1000] p-4 shadow-lg" data-testid="notification-permission">
      <div className="flex items-center space-x-3">
        <Bell className="w-5 h-5 text-primary" />
        <div>
          <p className="text-sm font-medium text-foreground">Enable Notifications</p>
          <p className="text-xs text-muted-foreground">Get alerts for high-priority tasks</p>
        </div>
        <Button 
          size="sm" 
          onClick={requestPermission}
          data-testid="button-enable-notifications"
        >
          Enable
        </Button>
      </div>
    </Card>
  );
}
