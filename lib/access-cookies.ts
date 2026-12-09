/**
 * The cookie name for template access. Kept apart from lib/access.ts so client code can use it
 * without pulling in the database driver.
 */

/** httpOnly, holds the random session token that the proxy checks against MongoDB. */
export const SESSION_COOKIE = "template_session";
