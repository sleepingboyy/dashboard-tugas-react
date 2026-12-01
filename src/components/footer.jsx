export default function Footer({ nama, nim }) {
    return (
        <footer className="footer">
            <p>
                Dibuat oleh <strong>{nama}</strong> ({nim}) — Teknik Informatika
            </p>
        </footer>
    );
}