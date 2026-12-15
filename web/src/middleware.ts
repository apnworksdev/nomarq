import { defineMiddleware } from 'astro:middleware';

import { isPreview } from './lib/sanity';

const user = import.meta.env.PREVIEW_USER || 'nomarq';
const password = import.meta.env.PREVIEW_PASSWORD;

function isAuthorized(header: string | null): boolean {
  if (!header?.startsWith('Basic ')) {
    return false;
  }
  try {
    return atob(header.slice(6)) === `${user}:${password}`;
  } catch {
    return false;
  }
}

/**
 * The preview site shows unpublished drafts: keep it out of search engines and,
 * when PREVIEW_PASSWORD is set, behind a browser login. The live site is untouched.
 */
export const onRequest = defineMiddleware(async (context, next) => {
  if (!isPreview) {
    return next();
  }

  if (password && !isAuthorized(context.request.headers.get('authorization'))) {
    return new Response('Login required', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Nomarq preview", charset="UTF-8"',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  const response = await next();
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
});
