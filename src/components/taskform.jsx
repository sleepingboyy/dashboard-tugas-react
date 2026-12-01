import { useState } from "react";

export default function TaskForm({ onAddTask }) {
    const [isOpen, setIsOpen] = useState(true);
    const [title, setTitle] = useState("");
    const [course, setCourse] = useState("");
    const [deadline, setDeadline] = useState("");
    const [priority, setPriority] = useState("Sedang");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !course.trim() || !deadline) return;

        onAddTask({
            id: Date.now(),
            title: title.trim(),
            course: course.trim(),
            deadline,
            priority,
            completed: false,
        });

        setTitle("");
        setCourse("");
        setDeadline("");
        setPriority("Sedang");
    };

    return (
        <section className="card form-section">
            <div className="section-header">
                <h3>Tambah Tugas Baru</h3>
                <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? "Sembunyikan Form" : "Tampilkan Form"}
                </button>
            </div>

            {/* Conditional Rendering */}
            {isOpen && (
                <form onSubmit={handleSubmit} className="task-form">
                    <input
                        type="text"
                        placeholder="Judul Tugas (misal: Implementasi React Props)"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Mata Kuliah (misal: Pengembangan Aplikasi Web)"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        required
                    />
                    <div className="form-row">
                        <input
                            type="date"
                            value={deadline}
                            onChange={(e) => setDeadline(e.target.value)}
                            required
                        />
                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="Tinggi">Prioritas Tinggi</option>
                            <option value="Sedang">Prioritas Sedang</option>
                            <option value="Rendah">Prioritas Rendah</option>
                        </select>
                        <button type="submit" className="btn-primary">
                            + Simpan Tugas
                        </button>
                    </div>
                </form>
            )}
        </section>
    );
}