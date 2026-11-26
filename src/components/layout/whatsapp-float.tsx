import { whatsappHref } from "@/config/site";

/** Floating WhatsApp shortcut, bottom-right on every page. */
export function WhatsAppFloat() {
  return (
    <a className="wa-float" href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Tutornet on WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16.02 3.2A12.74 12.74 0 0 0 5.1 22.46L3.2 28.8l6.5-1.86A12.75 12.75 0 1 0 16.02 3.2Zm0 23.27a10.5 10.5 0 0 1-5.36-1.47l-.38-.23-3.86 1.1 1.13-3.76-.25-.39a10.52 10.52 0 1 1 8.72 4.75Zm5.77-7.88c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08a8.6 8.6 0 0 1-2.54-1.57 9.5 9.5 0 0 1-1.76-2.19c-.18-.32 0-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.25-.61-.51-.53-.71-.54h-.6c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.08 1.3 3.29.16.21 2.25 3.43 5.44 4.81.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"
        />
      </svg>
      <span className="wa-label">Chat with us</span>
    </a>
  );
}
