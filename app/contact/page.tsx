import type { Metadata } from "next";
import { ContactBlock } from "@/components/site/contact-block";
import { Panel } from "@/components/site/panel";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: profile.lookingFor,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container console">
      <Panel id="contact" title="Contact" weight="primary" level={1}>
        <ContactBlock showResume showYoutube />
      </Panel>
    </div>
  );
}
