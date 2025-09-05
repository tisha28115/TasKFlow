import { useCallback, useEffect } from "react";
import { Task } from "@shared/schema";
import { isAfter, subMinutes } from "date-fns";

export function useNotifications() {
  const scheduleNotification = useCallback((task: Task) => {
    if (!("Notification" in window) || Notification.permission !== "granted") {
      return;
    }

    const dueDate = new Date(task.dueDate);
    const notificationTime = subMinutes(dueDate, 15); // 15 minutes before due
    const now = new Date();

    if (isAfter(notificationTime, now)) {
      const timeUntilNotification = notificationTime.getTime() - now.getTime();
      
      setTimeout(() => {
        if (!task.completed) {
          new Notification(`High Priority Task Due Soon!`, {
            body: `${task.title} is due at ${dueDate.toLocaleTimeString()}`,
            icon: "/favicon.ico",
            tag: `task-reminder-${task.id}`,
          });
        }
      }, timeUntilNotification);
    }
  }, []);

  const checkOverdueTasks = useCallback((tasks: Task[]) => {
    if (!("Notification" in window) || Notification.permission !== "granted") {
      return;
    }

    const now = new Date();
    const overdueTasks = tasks.filter(
      (task) => 
        !task.completed && 
        task.priority === "high" && 
        isAfter(now, new Date(task.dueDate))
    );

    if (overdueTasks.length > 0) {
      new Notification("Overdue High Priority Tasks!", {
        body: `You have ${overdueTasks.length} overdue high priority task(s)`,
        icon: "/favicon.ico",
        tag: "overdue-tasks",
      });
    }
  }, []);

  return {
    scheduleNotification,
    checkOverdueTasks,
  };
}
