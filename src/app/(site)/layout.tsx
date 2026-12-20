import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Chatbot from "@/components/site/Chatbot";
import Effects from "@/components/site/Effects";
import ScrollTop from "@/components/site/ScrollTop";
import { getContent } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const c = await getContent();
  return (
    <>
      <noscript>
        <style>{`.reveal,.word-in{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <Header settings={c.settings} nav={c.nav} contact={c.contact} />
      <main id="main">{children}</main>
      <Footer c={c} />
      {!c.chatbot.enabled && <ScrollTop />}
      <Chatbot cfg={c.chatbot} />
      <Effects headCode={c.seo.headScripts} />
    </>
  );
}
