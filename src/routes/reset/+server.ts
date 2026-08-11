import { redirect } from '@sveltejs/kit';
import { resetDemo } from '$lib/server/queries';

export async function POST() {
  resetDemo();
  throw redirect(303, '/');
}

export async function GET() {
  resetDemo();
  throw redirect(303, '/');
}
