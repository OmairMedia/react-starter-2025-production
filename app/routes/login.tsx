import type { Route } from './+types/login';

/**
 * [11-08-2025 00:20:19]
 * Login page route component. Renders a basic placeholder UI; replace with real form later.
 * @returns React element representing the login page
 */
export default function Login() {
  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1 className="text-xl font-semibold">Login</h1>
      <p className="text-gray-600">Please sign in to continue.</p>
    </main>
  );
}

/**
 * [11-08-2025 00:20:19]
 * SEO metadata for the login route.
 */
export function meta(): Route.MetaDescriptor[] {
  return [{ title: 'Login' }, { name: 'description', content: 'Sign in to your account' }];
}
