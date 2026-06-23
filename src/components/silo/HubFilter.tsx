"use client";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

// Reads ?topic= and filters the archive cards client-side (no extra route).
export function HubFilter() {
  const params = useSearchParams();
  const topic = params.get("topic") ?? "";
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>("[data-archive-card]");
    let visible = 0;
    cards.forEach((card) => {
      const match = !topic || card.getAttribute("data-subtopic") === topic;
      card.style.display = match ? "" : "none";
      if (match) visible += 1;
    });
    const empty = document.getElementById("archive-empty");
    if (empty) empty.style.display = visible === 0 ? "block" : "none";
    document.querySelectorAll<HTMLElement>(".subchips a").forEach((a) => {
      a.classList.toggle("active", (a.getAttribute("data-chip") ?? "") === topic);
    });
  }, [topic]);
  return null;
}
