import type { Route } from './+types/register';

/**
 * [11-08-2025 00:20:19]
 * Register page route component. Renders a basic placeholder UI; replace with real form later.
 * @returns React element representing the register page
 */
export default function Register() {
  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1 className="text-xl font-semibold">Register</h1>
      <p className="text-gray-600">Create a new account to get started.</p>
    </main>
  );
}

/**
 * [11-08-2025 00:20:19]
 * SEO metadata for the register route.
 */
export function meta(): Route.MetaDescriptor[] {
  return [{ title: 'Register' }, { name: 'description', content: 'Create a new account' }];
}
