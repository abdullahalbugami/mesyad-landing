import { notFound } from 'next/navigation';
import { Contact } from '@/components/site/Contact';
import { Footer } from '@/components/site/Footer';
import { Hero } from '@/components/site/Hero';
import { Nav } from '@/components/site/Nav';
import { Services } from '@/components/site/Services';
import { SmoothAnchors } from '@/components/site/SmoothAnchors';
import { SplitSection } from '@/components/site/SplitSection';
import { WhatsAppFab } from '@/components/site/WhatsAppFab';
import { Audiences } from '@/components/site/Audiences';
import { getDict } from '@/content';
import { media, pick } from '@/content/media';
import { isLocale } from '@/content/types';

export default async function LandingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDict(locale);

  return (
    <>
      <SmoothAnchors />
      <Nav dict={dict} locale={locale} />

      <main>
        <Hero dict={dict} />

        {/* About and vision mirror each other; the flip is the page's rhythm. */}
        <SplitSection
          id="about"
          heading={dict.about.heading}
          body={dict.about.body}
          media={{ primary: pick(media.about, 0), secondary: pick(media.about, 1) }}
        />
        <SplitSection
          id="vision"
          heading={dict.vision.heading}
          body={dict.vision.body}
          reverse
          media={{ primary: pick(media.approach, 0), secondary: pick(media.approach, 1) }}
        />

        <Services dict={dict} />
        <Audiences dict={dict} />
        <Contact dict={dict} locale={locale} />
      </main>

      <Footer dict={dict} />
      <WhatsAppFab label={dict.contact.whatsapp} message={dict.brand.name} />
    </>
  );
}
