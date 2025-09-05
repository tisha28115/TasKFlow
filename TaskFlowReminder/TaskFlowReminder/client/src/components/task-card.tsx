import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Task } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit2, Trash2, Calendar, Clock, Check } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { format, isAfter, isToday, isTomorrow, isYesterday } from "date-fns";
import { cn } from "@/lib/utils";
import DeleteConfirmationModal from "./delete-confirmation-modal";

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const updateTaskMutation = useMutation({
    mutationFn: async (updates: Partial<Task>) => {
      const response = await apiRequest("PATCH", `/api/tasks/${task.id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update task",
        variant: "destructive",
      });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", `/api/tasks/${task.id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: "Success",
        description: "Task deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete task",
        variant: "destructive",
      });
    },
  });

  const handleToggleComplete = () => {
    updateTaskMutation.mutate({ completed: !task.completed });
  };

  const handleDelete = () => {
    deleteTaskMutation.mutate();
    setIsDeleteModalOpen(false);
  };

  const formatDueDate = (date: Date) => {
    if (isToday(date)) return `Today, ${format(date, "h:mm a")}`;
    if (isTomorrow(date)) return `Tomorrow, ${format(date, "h:mm a")}`;
    if (isYesterday(date)) return `Yesterday, ${format(date, "h:mm a")}`;
    return format(date, "MMM d, h:mm a");
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-secondary text-secondary-foreground";
      case "medium":
        return "bg-warning text-warning-foreground";
      case "low":
        return "bg-success text-success-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const dueDate = new Date(task.dueDate);
  const isOverdue = isAfter(new Date(), dueDate) && !task.completed;

  return (
    <>
      <div
        className={cn(
          "task-card bg-card rounded-lg border border-border p-4 shadow-sm",
          `priority-${task.priority}`,
          task.completed && "task-completed",
          isOverdue && "border-secondary"
        )}
        data-testid={`task-card-${task.id}`}
      >
        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggleComplete}
            className="checkbox-custom mt-1"
            disabled={updateTaskMutation.isPending}
            data-testid={`checkbox-task-${task.id}`}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2 flex-wrap">
              <h3 
                className="font-medium text-foreground" 
                data-testid={`task-title-${task.id}`}
              >
                {task.title}
              </h3>
              <Badge 
                className={cn("text-xs font-medium", getPriorityColor(task.priority))}
                data-testid={`task-priority-${task.id}`}
              >
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </Badge>
              {task.completed && (
                <Badge className="bg-success text-success-foreground text-xs font-medium">
                  <Check className="w-3 h-3 mr-1" />
                  Completed
                </Badge>
              )}
              {isOverdue && (
                <Badge className="bg-secondary text-secondary-foreground text-xs font-medium">
                  <Clock className="w-3 h-3 mr-1" />
                  Overdue
                </Badge>
              )}
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span 
                  className={isOverdue ? "text-secondary" : ""}
                  data-testid={`task-due-date-${task.id}`}
                >
                  {formatDueDate(dueDate)}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span data-testid={`task-created-${task.id}`}>
                  {format(new Date(task.createdAt), "MMM d")}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="p-1 h-auto"
              data-testid={`button-edit-${task.id}`}
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsDeleteModalOpen(true)}
              className="p-1 h-auto hover:text-secondary"
              data-testid={`button-delete-${task.id}`}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        isDeleting={deleteTaskMutation.isPending}
        taskTitle={task.title}
      />
    </>
  );
}
