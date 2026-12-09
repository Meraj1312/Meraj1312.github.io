import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          {profile.name} · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
