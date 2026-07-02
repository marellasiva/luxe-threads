import AdminLayout from '@/components/admin/AdminLayout';

export const metadata = {
  title: 'Admin Dashboard | LUXE THREADS',
};

export default function AdminRouteLayout({ children }) {
  return <AdminLayout>{children}</AdminLayout>;
}
