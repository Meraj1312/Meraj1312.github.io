import { profile } from "@/content/profile";
import { DEV } from "@/lib/env";
import { ExternalLink } from "./external-link";
import { Todo } from "./todo";

export function ContactBlock({
  showResume = false,
  showYoutube = false,
}: {
  showResume?: boolean;
  /** The YouTube channel row: /contact only, so the home page has no video links. */
  showYoutube?: boolean;
}) {
  return (
    <>
      <p style={{ maxWidth: "62ch" }}>
        {profile.lookingFor}
      </p>
      <dl className="contact-list">
        <dt>Email</dt>
        <dd>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </dd>
        <dt>LinkedIn</dt>
        <dd>
          <a href={profile.linkedin} rel="noopener noreferrer">
            {profile.linkedinLabel}
          </a>
        </dd>
        <dt>GitHub</dt>
        <dd>
          <a href={profile.github} rel="noopener noreferrer">
            {profile.githubLabel}
          </a>
        </dd>
        {showYoutube && (
          <>
            <dt>YouTube</dt>
            <dd>
              <ExternalLink href={profile.youtube}>{profile.youtubeLabel}</ExternalLink>
            </dd>
          </>
        )}
        {showResume && (profile.resumeUrl || DEV) && (
          <>
            <dt>Résumé</dt>
            <dd>
              {profile.resumeUrl ? (
                <a href={profile.resumeUrl}>Résumé (PDF)</a>
              ) : (
                <Todo>résumé link: on hold, see the summary</Todo>
              )}
            </dd>
          </>
        )}
      </dl>
    </>
  );
}
