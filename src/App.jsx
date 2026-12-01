import { useState } from "react";
import Navbar from "./components/navbar";
import StatsCard from "./components/statscard";
import TaskForm from "./components/taskform";
import FilterBar from "./components/filterbar";
import TaskCard from "./components/taskcard";
import Footer from "./components/footer";
import "./App.css";

const INITIAL_TASKS = [
  {
    id: 1,
    title: "Membuat Aplikasi React Component-Based UI",
    course: "Pengembangan Aplikasi Web",
    deadline: "2026-12-05",
    priority: "Tinggi",
    completed: false,
  },
  {
    id: 2,
    title: "Perancangan ERD & Implementasi Prisma",
    course: "Basis Data Lanjut",
    deadline: "2026-12-02",
    priority: "Sedang",
    completed: true,
  },
  {
    id: 3,
    title: "Evaluasi Usability SUS & UEQ-S",
    course: "Interaksi Manusia dan Komputer",
    deadline: "2026-12-08",
    priority: "Rendah",
    completed: false,
  },
];

export default function App() {
  // Identitas Mahasiswa
  const studentInfo = {
    nama: "Sekarmaji Hukman Adala Hamdani",
    nim: "1247050124",
  };

  // State Management
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");

  // Event Handlers
  const handleAddTask = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  const handleToggleStatus = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Filter & Search Logic
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.course.toLowerCase().includes(searchQuery.toLowerCase());

    if (filterStatus === "Selesai") return matchesSearch && task.completed;
    if (filterStatus === "Belum Selesai") return matchesSearch && !task.completed;
    return matchesSearch;
  });

  // Statistik
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="app-container">
      <Navbar nama={studentInfo.nama} nim={studentInfo.nim} />

      <main className="main-content">
        {/* Reusable Component StatsCard */}
        <section className="stats-grid">
          <StatsCard title="Total Tugas" count={totalTasks} colorClass="blue" />
          <StatsCard title="Belum Selesai" count={pendingTasks} colorClass="orange" />
          <StatsCard title="Sudah Selesai" count={completedTasks} colorClass="green" />
        </section>

        {/* Form Tambah Tugas */}
        <TaskForm onAddTask={handleAddTask} />

        {/* Filter & Pencarian */}
        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filterStatus={filterStatus}
          onFilterChange={setFilterStatus}
        />

        {/* Conditional Rendering & List Rendering */}
        <section className="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <p>Tidak ada tugas yang sesuai dengan filter atau pencarian.</p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleStatus={handleToggleStatus}
                onDeleteTask={handleDeleteTask}
              />
            ))
          )}
        </section>
      </main>

      <Footer nama={studentInfo.nama} nim={studentInfo.nim} />
    </div>
  );
}