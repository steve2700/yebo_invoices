"use client";

// Opens WhatsApp with a message already written. If fieldId is given, whatever the person typed in that box is added to the message.
export default function WhatsAppNote({ base, intro, fieldId, label, className }: { base: string; intro: string; fieldId?: string; label: string; className?: string }) {
  return (
    <button
      type="button"
      className={className ?? "inline-flex min-h-10 items-center rounded-full border border-ink/20 bg-white px-4 text-sm font-bold active:scale-[.98]"}
      onClick={() => {
        const box = fieldId ? (document.getElementById(fieldId) as HTMLTextAreaElement | null) : null;
        const extra = box?.value.trim();
        const text = extra ? `${intro}\n${extra}` : intro;
        window.open(base + encodeURIComponent(text), "_blank", "noopener,noreferrer");
      }}
    >
      {label}
    </button>
  );
}
