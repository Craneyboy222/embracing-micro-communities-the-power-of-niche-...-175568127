import Link from 'next/link';

const AdminDashboard = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <ul className="list-disc pl-6">
        <li className="mb-2">
          <Link href="/admin/users">
            <a className="text-blue-600 hover:underline">Manage Users</a>
          </Link>
        </li>
        <li className="mb-2">
          <Link href="/admin/products">
            <a className="text-blue-600 hover:underline">Manage Products</a>
          </Link>
        </li>
        <li className="mb-2">
          <Link href="/admin/orders">
            <a className="text-blue-600 hover:underline">Manage Orders</a>
          </Link>
        </li>
        <li className="mb-2">
          <Link href="/admin/analytics">
            <a className="text-blue-600 hover:underline">View Analytics</a>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default AdminDashboard;
