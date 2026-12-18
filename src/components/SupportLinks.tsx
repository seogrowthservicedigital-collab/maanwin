"use client";

import React, { useEffect, useState } from "react";

export default function SupportLinks() {
  const [whatsapp, setWhatsapp] = useState("https://wa.me/919999999999");
  const [telegram, setTelegram] = useState("https://t.me/maanwingame");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.whatsappLink) setWhatsapp(d.whatsappLink);
        if (d.telegramLink) setTelegram(d.telegramLink);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5">
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2.5 rounded-full bg-emerald-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/30 hover:brightness-110 transition-all text-center"
      >
        WhatsApp Support
      </a>
      <a
        href={telegram}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2.5 rounded-full bg-sky-500 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/30 hover:brightness-110 transition-all text-center"
      >
        Telegram Channel
      </a>
    </div>
  );
}
