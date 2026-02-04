import { ReactSortable } from "react-sortablejs";
import type { DeliveryTask } from "@/modules/delivery/types/delivery-board.types";
import SortableTaskItem from "./SortableTaskItem";

// Extended type that includes 'id' for react-sortablejs compatibility
type SortableTask = DeliveryTask & { id: string };

type SortableTaskListProps = {
  tasks: DeliveryTask[];
  onReorder: (tasks: DeliveryTask[]) => void;
  selectedTaskId?: string | null;
  onTaskSelect?: (task: DeliveryTask) => void;
  className?: string;
};

export default function SortableTaskList({
  tasks,
  onReorder,
  selectedTaskId,
  onTaskSelect,
  className = "",
}: SortableTaskListProps) {
  // Convert tasks to include 'id' for react-sortablejs
  const sortableTasks: SortableTask[] = tasks.map((task) => ({
    ...task,
    id: task._id,
  }));

  const handleSetList = (newList: SortableTask[]) => {
    // Update routeSequence for all tasks and remove the 'id' property
    const updatedTasks: DeliveryTask[] = newList.map((task, index) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { id: _sortableId, ...rest } = task;
      return {
        ...rest,
        _id: task._id,
        routeSequence: index + 1,
      } as DeliveryTask;
    });
    onReorder(updatedTasks);
  };

  if (tasks.length === 0) {
    return (
      <div className={`flex items-center justify-center h-full ${className}`}>
        <div className="text-center text-muted-foreground">
          <p className="text-sm">No delivery tasks found</p>
          <p className="text-xs mt-1">
            Create tasks first or adjust your filters
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`h-full overflow-y-auto ${className}`}>
      <ReactSortable
        list={sortableTasks}
        setList={handleSetList}
        animation={200}
        handle=".drag-handle"
        className="space-y-2 p-1"
      >
        {sortableTasks.map((task, index) => (
          <SortableTaskItem
            key={task._id}
            task={task}
            index={index}
            isSelected={selectedTaskId === task._id}
            onClick={() => onTaskSelect?.(task)}
          />
        ))}
      </ReactSortable>
    </div>
  );
}
