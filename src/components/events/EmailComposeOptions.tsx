"use client";

import { useLocale } from "@/lib/useLocale";

interface EmailComposeOptionsProps {
  to: string;
  subject: string;
  body: string;
  onClose?: () => void;
  variant?: "dark" | "light";
}

export function EmailComposeOptions({
  to,
  subject,
  body,
  onClose,
}: EmailComposeOptionsProps) {
  const { locale } = useLocale();
  const isEn = locale === "en";

  const encTo = encodeURIComponent(to);
  const encSubject = encodeURIComponent(subject);
  const encBody = encodeURIComponent(body);

  const clients = [
    {
      label: "Gmail",
      icon: "📧",
      href: `https://mail.google.com/mail/?view=cm&to=${encTo}&su=${encSubject}&body=${encBody}`,
    },
    {
      label: "Outlook / Hotmail",
      icon: "📬",
      href: `https://outlook.live.com/mail/0/deeplink/compose?to=${encTo}&subject=${encSubject}&body=${encBody}`,
    },
    {
      label: "Yahoo Mail",
      icon: "✉️",
      href: `https://compose.mail.yahoo.com/?to=${encTo}&subject=${encSubject}&body=${encBody}`,
    },
  ];

  const card = (
    <div
      className="w-full max-w-sm rounded-2xl bg-white p-6 text-[#12261E] shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >
      <h3 className="text-lg font-bold text-[#12261E]">
        {isEn ? "Choose email client" : "Alege clientul de email"}
      </h3>
      <p className="mt-1 text-xs text-[#12261E]/65">
        {isEn ? "Open with your preferred app:" : "Deschide cu aplicația preferată:"}
      </p>

      <div className="mt-4 space-y-2.5">
        {clients.map((client) => (
          <a
            key={client.label}
            href={client.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onClose?.()}
            className="flex min-h-12 w-full items-center justify-between rounded-xl border border-[#12261E]/12 bg-[#F8FAFC] px-4 text-sm font-medium text-[#12261E] transition hover:border-[#12261E]/30 hover:bg-[#F1F5F9]"
          >
            <span className="flex items-center gap-3">
              <span aria-hidden="true" className="text-base">{client.icon}</span>
              <span>{client.label}</span>
            </span>
            <span aria-hidden="true" className="text-[#12261E]/50">→</span>
          </a>
        ))}
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="mt-4 flex min-h-11 w-full items-center justify-center rounded-xl border border-[#12261E]/15 bg-white text-xs font-semibold text-[#12261E]/75 transition hover:bg-[#F8FAFC]"
        >
          {isEn ? "Cancel" : "Anulează"}
        </button>
      )}
    </div>
  );

  if (onClose) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      >
        {card}
      </div>
    );
  }

  return <div className="mt-5 flex justify-center">{card}</div>;
}
