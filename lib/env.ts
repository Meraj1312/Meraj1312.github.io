/*
 * DEV is true in `next dev`. Set PREVIEW_PRODUCTION=1 to see in dev what
 * production will render: no TODO markers, no unpublished posts.
 */
export const DEV = process.env.NODE_ENV !== "production" && process.env.PREVIEW_PRODUCTION !== "1";
