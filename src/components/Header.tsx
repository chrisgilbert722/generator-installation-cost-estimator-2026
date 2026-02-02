export default function Header() {
    return (
        <header style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                Generator Installation Cost Estimator
            </h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>
                Calculate backup generator costs by type, capacity, fuel, and installation complexity
            </p>
        </header>
    );
}
