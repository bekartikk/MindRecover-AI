import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteNav } from "@/components/marketing/site-nav";
import { ContactView } from "@/components/support/contact-view";

export default function ContactPage() {
  return (
    <>
      <SiteNav />
      <ContactView />
      <SiteFooter />
    </>
  );
}
