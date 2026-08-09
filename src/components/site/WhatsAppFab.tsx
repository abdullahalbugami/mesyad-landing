import { SocialIcon } from '@/components/ui/SocialIcon';
import { whatsappHref } from '@/content/site';

/*
 * Pinned to the reading-end corner: bottom-left in Arabic, bottom-right in
 * English, which is where each convention already puts it. WhatsApp is how this
 * market actually makes first contact, so it outranks the form for reach.
 */
export function WhatsAppFab({ label, message }: { label: string; message: string }) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-5 end-5 z-40 grid size-13 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] transition-transform duration-300 hover:scale-105"
    >
      <SocialIcon name="whatsapp" className="size-7" />
    </a>
  );
}
