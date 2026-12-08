export function WhatsAppFloat() {
  const phone = '919601893213';
  const message = encodeURIComponent(
    'Hello RelyReg, I would like to discuss medical device regulatory and quality consulting.'
  );
  const href = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with RelyReg on WhatsApp (+91 96018 93213)"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-4 py-3 rounded-full shadow-elevated transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
    >
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        className="w-5 h-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.613 4.648 1.777 6.673L2.667 29.333l6.84-1.744A13.27 13.27 0 0 0 16.004 29.333C23.367 29.333 29.34 23.36 29.34 16c0-7.36-5.973-13.333-13.336-13.333Zm7.775 18.88c-.328.922-1.912 1.762-2.642 1.874-.675.102-1.53.144-2.468-.154-.57-.182-1.302-.424-2.24-.83-3.94-1.701-6.512-5.676-6.709-5.939-.197-.263-1.6-2.129-1.6-4.06 0-1.932 1.012-2.88 1.372-3.274.36-.394.786-.492 1.048-.492.262 0 .524.003.754.014.242.012.566-.092.886.677.328.788 1.115 2.72 1.213 2.917.098.197.164.427.033.69-.131.262-.197.426-.394.656-.197.23-.414.514-.59.69-.197.196-.402.41-.173.803.23.394 1.021 1.685 2.193 2.73 1.506 1.343 2.776 1.76 3.17 1.956.394.197.624.164.853-.098.23-.263.984-1.148 1.246-1.542.263-.394.525-.328.886-.197.36.131 2.295 1.082 2.689 1.279.393.197.656.295.754.459.098.164.098.951-.23 1.873Z" />
      </svg>
      <span className="hidden sm:inline text-xs font-bold tracking-wide">
        WhatsApp Us
      </span>
    </a>
  );
}
