export default function StatsCard({ title, count, colorClass }) {
    return (
        <div className={`stats-card ${colorClass}`}>
            <span className="stats-title">{title}</span>
            <h2 className="stats-count">{count}</h2>
        </div>
    );
}