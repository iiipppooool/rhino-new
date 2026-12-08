import type { NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

/**
 * Next 16 renamed the middleware convention to proxy. Same role: refresh the
 * auth cookie and bounce logged-out visitors away from /admin. Still only a
 * convenience redirect; requireStaff() in the layout and in every server
 * action is the actual authorisation check.
 */
export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Everything except static assets and image files, so the auth cookie is
     * refreshed on normal navigation without running on every asset request.
     */
    '/((?!_next/static|_next/image|favicon.ico|photos/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|xml|txt)$).*)',
  ],
};
