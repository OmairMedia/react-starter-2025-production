import type { Route } from './+types/dashboard';

/**
 * [11-08-2025 00:20:19]
 * Dashboard page route component. Placeholder content for authenticated area.
 * @returns React element representing the dashboard
 */
export default function Dashboard() {
  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <p className="text-gray-600">Welcome to your dashboard.</p>
    </main>
  );
}

/**
 * [11-08-2025 00:20:19]
 * SEO metadata for the dashboard route.
 */
export function meta(): Route.MetaDescriptor[] {
  return [{ title: 'Dashboard' }, { name: 'description', content: 'User dashboard overview' }];
}
