import { memo } from "react";

// Komponen baris tugas yang dibungkus React.memo agar hanya render ulang saat props berubah
const TaskItem = memo(function TaskItem({ task, onToggle }) {
  return (
    <li className={`task-row ${task.done ? "task-row--done" : ""}`.trim()}>
      <div className="task-main">
        <span className="task-marker" aria-hidden="true">
          {task.done ? "✓" : "○"}
        </span>
        <span className="task-title">{task.title}</span>
      </div>
      <button
        type="button"
        className="btn-toggle"
        aria-pressed={task.done}
        onClick={() => onToggle(task.id)}
      >
        {task.done ? "Aktifkan" : "Selesai"}
      </button>
    </li>
  );
});

export default TaskItem;
