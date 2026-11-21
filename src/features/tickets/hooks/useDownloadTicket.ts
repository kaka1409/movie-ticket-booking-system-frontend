"use client";

import { useCallback, useRef, useState } from "react";
import { useToast } from "@/contexts/ToastContext";
import { useLocale } from "@/contexts/LocaleContext";

export function useDownloadTicket() {
  const [isDownloading, setIsDownloading] = useState(false);
  const ticketRef = useRef<HTMLDivElement>(null);
  const { notify } = useToast();
  const { translate } = useLocale();

  const downloadTicket = useCallback(
    async (filename: string = "ticket.png", target?: HTMLElement | null) => {
      const element = target ?? ticketRef.current;
      if (!element) return;

      setIsDownloading(true);
      try {
        // html-to-image is only needed at click time — defer the download so
        // ticket pages do not ship it in the initial bundle.
        const { toPng } = await import("html-to-image");
        const dataUrl = await toPng(element, {
          quality: 0.95,
          cacheBust: true,
          pixelRatio: 2,
        });

        const link = document.createElement("a");
        link.download = filename;
        link.href = dataUrl;
        link.click();
      } catch (error) {
        console.error("Failed to download ticket:", error);
        notify(translate("tickets.download_failed"), { variant: "error" });
      } finally {
        setIsDownloading(false);
      }
    },
    [notify, translate],
  );

  return { ticketRef, downloadTicket, isDownloading };
}
