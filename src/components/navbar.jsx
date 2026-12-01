export default function Navbar({ nama, nim }) {
    return (
        <header className="navbar">
            <div className="navbar-brand">
                <h1>📚 TaskKu — Dashboard Tugas Kuliah</h1>
                <p>Pengembangan Aplikasi Web • React Component-Based UI</p>
            </div>
            <div className="student-badge">
                <strong>{nama}</strong>
                <span>NIM: {nim}</span>
            </div>
        </header>
    );
}
export const INITIAL_TASKS = [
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
