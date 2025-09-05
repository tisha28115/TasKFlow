import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Task } from "@shared/schema";
import TaskList from "@/components/task-list";
import AddTaskModal from "@/components/add-task-modal";
import NotificationPermission from "@/components/notification-permission";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Plus, Settings, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";

type FilterType = "all" | "pending" | "completed" | "high-priority";

export default function Home() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const filteredTasks = tasks.filter((task) => {
    switch (filter) {
      case "pending":
        return !task.completed;
      case "completed":
        return task.completed;
      case "high-priority":
        return task.priority === "high" && !task.completed;
      default:
        return true;
    }
  });

  const completedCount = tasks.filter(task => task.completed).length;
  const totalCount = tasks.length;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <NotificationPermission />
      
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Check className="w-4 h-4 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-semibold text-foreground" data-testid="app-title">TaskFlow</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-muted-foreground" data-testid="task-stats">
                <span data-testid="completed-count">{completedCount}</span> of{" "}
                <span data-testid="total-count">{totalCount}</span> completed
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={toggleTheme}
                data-testid="button-theme-toggle"
              >
                {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                data-testid="button-settings"
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex space-x-1 bg-muted p-1 rounded-lg">
          {[
            { key: "all", label: "All Tasks" },
            { key: "pending", label: "Pending" },
            { key: "completed", label: "Completed" },
            { key: "high-priority", label: "High Priority" },
          ].map((tab) => (
            <Button
              key={tab.key}
              variant="ghost"
              size="sm"
              onClick={() => setFilter(tab.key as FilterType)}
              className={cn(
                "flex-1 py-2 px-4 text-sm font-medium rounded-md",
                filter === tab.key
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
              data-testid={`filter-${tab.key}`}
            >
              {tab.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 pb-24">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12" data-testid="empty-state">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              {filter === "all" ? "No tasks found" : `No ${filter} tasks`}
            </h3>
            <p className="text-muted-foreground mb-6">
              {filter === "all" 
                ? "Get started by adding your first task!" 
                : "Try adjusting your filter or add a new task."
              }
            </p>
            <Button 
              onClick={() => setIsAddModalOpen(true)}
              data-testid="button-add-task-empty"
            >
              Add Task
            </Button>
          </div>
        ) : (
          <TaskList tasks={filteredTasks} />
        )}
      </main>

      {/* Floating Action Button */}
      <Button
        onClick={() => setIsAddModalOpen(true)}
        className="floating-add-btn w-14 h-14 rounded-full shadow-lg hover:scale-105 transition-all duration-200"
        data-testid="button-add-task-floating"
      >
        <Plus className="w-6 h-6" />
      </Button>

      {/* Add Task Modal */}
      <AddTaskModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </>
  );
}
