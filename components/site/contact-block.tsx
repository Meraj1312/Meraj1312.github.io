import { profile } from "@/content/profile";
import { DEV } from "@/lib/env";
import { Todo } from "./todo";

export function ContactBlock({ showResume = false }: { showResume?: boolean }) {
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
