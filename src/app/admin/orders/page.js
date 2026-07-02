export const metadata = {
  title: 'Admin Orders | LUXE THREADS',
};

export default function AdminOrdersPage() {
  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Orders</h1>
      <p style={{ color: '#64748b', marginBottom: 24 }}>View recent orders and manage order status for your store.</p>
      <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e5e7eb' }}>
        <p style={{ color: '#64748b' }}>No live order backend is connected yet. This page is ready for your client-specific order management UI.</p>
      </div>
    </div>
  );
}
