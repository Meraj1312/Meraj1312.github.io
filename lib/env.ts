/*
 * DEV is true in `next dev`. Set PREVIEW_PRODUCTION=1 to see in dev what
 * production will render: no TODO markers, no unpublished posts.
 */
const NOT_PROD = process.env.NODE_ENV !== "production";

/**
 * FIXTURE_PUBLISHED=1 (dev only, ignored in production builds): render every
 * post as if published, with no dev markers, so the finished page can be
 * reviewed. Never affects what production publishes.
 */
export const FIXTURE_PUBLISHED = NOT_PROD && process.env.FIXTURE_PUBLISHED === "1";

export const DEV = NOT_PROD && process.env.PREVIEW_PRODUCTION !== "1" && !FIXTURE_PUBLISHED;
