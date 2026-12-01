export default function TaskCard({ task, onToggleStatus, onDeleteTask }) {
    return (
        <div className={`task-card ${task.completed ? "completed" : ""}`}>
            <div className="task-info">
                <div className="task-badges">
                    <span className="course-tag">{task.course}</span>
                    <span className={`priority-tag priority-${task.priority.toLowerCase()}`}>
                        {task.priority}
                    </span>
                </div>
                <h4>{task.title}</h4>
                <p className="deadline">Deadline: {task.deadline}</p>
            </div>

            <div className="task-actions">
                <button
                    type="button"
                    className={task.completed ? "btn-undo" : "btn-done"}
                    onClick={() => onToggleStatus(task.id)}
                >
                    {task.completed ? "↩ Batal Selesai" : "✓ Selesai"}
                </button>
                <button
                    type="button"
                    className="btn-delete"
                    onClick={() => onDeleteTask(task.id)}
                >
                    🗑 Hapus
                </button>
            </div>
        </div>
    );
}