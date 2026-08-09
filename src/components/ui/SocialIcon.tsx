/*
 * Brand marks drawn inline. Icon sets keep these behind a licence or omit them
 * entirely (X and WhatsApp in particular), and four short paths cost less than
 * a dependency.
 */

export type SocialName = 'x' | 'instagram' | 'linkedin' | 'whatsapp';

const PATHS: Record<SocialName, React.ReactNode> = {
  x: (
    <path
      fill="currentColor"
      d="M18.9 2.2h3.1l-6.8 7.8L23 21.8h-6.3l-4.9-6.4-5.6 6.4H3.1l7.3-8.3L1.4 2.2h6.4l4.4 5.9 6.7-5.9Zm-1.1 17.7h1.7L7.3 4H5.5l12.3 15.9Z"
    />
  ),
  instagram: (
    <>
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.2" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M5 3.2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6ZM3.1 9.3h3.8v11.6H3.1V9.3Zm6.2 0H13v1.6h.05c.5-.94 1.75-1.93 3.6-1.93 3.85 0 4.56 2.3 4.56 5.28v6.65h-3.8v-5.9c0-1.4-.03-3.2-1.98-3.2-1.98 0-2.29 1.5-2.29 3.1v6h-3.8V9.3Z"
    />
  ),
  whatsapp: (
    <path
      fill="currentColor"
      d="M12.04 2.5c-5.23 0-9.48 4.24-9.48 9.47 0 1.67.44 3.3 1.27 4.74L2.5 21.5l4.94-1.29a9.45 9.45 0 0 0 4.6 1.17h.01c5.22 0 9.47-4.24 9.47-9.47 0-2.53-.99-4.9-2.78-6.69a9.4 9.4 0 0 0-6.7-2.72Zm0 17.1h-.01a7.87 7.87 0 0 1-4-1.1l-.29-.17-2.93.77.78-2.86-.19-.29a7.85 7.85 0 0 1-1.2-4.19c0-4.34 3.53-7.87 7.88-7.87a7.82 7.82 0 0 1 5.56 2.31 7.8 7.8 0 0 1 2.3 5.57c0 4.34-3.54 7.86-7.9 7.86Zm4.32-5.89c-.24-.12-1.4-.69-1.62-.77-.22-.08-.38-.12-.54.12s-.61.77-.75.93c-.14.16-.28.18-.51.06a6.4 6.4 0 0 1-1.9-1.17 7.1 7.1 0 0 1-1.31-1.63c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.17.04-.31-.02-.43-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.63.3-.22.24-.83.81-.83 1.98s.85 2.3.97 2.46c.12.16 1.67 2.55 4.05 3.58.57.24 1 .39 1.35.5.57.18 1.09.16 1.5.1.46-.07 1.4-.58 1.6-1.13.2-.55.2-1.02.14-1.12-.06-.1-.22-.16-.46-.28Z"
    />
  ),
};

export function SocialIcon({ name, className }: { name: SocialName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      {PATHS[name]}
    </svg>
  );
}
