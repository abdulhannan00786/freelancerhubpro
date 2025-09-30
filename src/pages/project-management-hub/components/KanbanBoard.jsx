import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const KanbanBoard = ({ tasks, onTaskMove, onTaskEdit }) => {
  const [draggedTask, setDraggedTask] = useState(null);

  const columns = [
    { id: 'todo', title: 'To Do', color: 'bg-gray-100' },
    { id: 'in-progress', title: 'In Progress', color: 'bg-blue-100' },
    { id: 'review', title: 'Review', color: 'bg-yellow-100' },
    { id: 'completed', title: 'Completed', color: 'bg-green-100' }
  ];

  const handleDragStart = (e, task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, columnId) => {
    e?.preventDefault();
    if (draggedTask && draggedTask?.status !== columnId) {
      onTaskMove(draggedTask?.id, columnId);
    }
    setDraggedTask(null);
  };

  const getTasksByColumn = (columnId) => {
    return tasks?.filter(task => task?.status === columnId);
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return 'border-l-red-500';
      case 'medium':
        return 'border-l-yellow-500';
      case 'low':
        return 'border-l-green-500';
      default:
        return 'border-l-gray-500';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Project Board</h3>
        <Button variant="outline" size="sm">
          <Icon name="Plus" size={16} />
          Add Task
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns?.map((column) => (
          <div
            key={column?.id}
            className="min-h-96"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column?.id)}
          >
            <div className={`${column?.color} rounded-lg p-3 mb-4`}>
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-foreground">{column?.title}</h4>
                <span className="text-sm text-muted-foreground bg-white px-2 py-1 rounded-full">
                  {getTasksByColumn(column?.id)?.length}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {getTasksByColumn(column?.id)?.map((task) => (
                <div
                  key={task?.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, task)}
                  className={`bg-white border border-border rounded-lg p-4 cursor-move hover:shadow-soft transition-smooth border-l-4 ${getPriorityColor(task?.priority)}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-medium text-foreground text-sm line-clamp-2">{task?.title}</h5>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onTaskEdit(task?.id)}
                      className="p-1 h-auto"
                    >
                      <Icon name="MoreHorizontal" size={14} />
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{task?.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-full overflow-hidden">
                        <img
                          src={task?.assignee?.avatar}
                          alt={task?.assignee?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{task?.assignee?.name}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      {task?.hasComments && (
                        <Icon name="MessageSquare" size={12} className="text-muted-foreground" />
                      )}
                      {task?.hasAttachments && (
                        <Icon name="Paperclip" size={12} className="text-muted-foreground" />
                      )}
                      <span className="text-xs text-muted-foreground">{task?.dueDate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;