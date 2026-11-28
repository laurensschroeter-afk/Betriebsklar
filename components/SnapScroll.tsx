"use client";
import { useEffect } from "react";

/** Aktiviert sanften Scroll-Snap nur auf der Startseite (ab md, siehe globals.css). */
export function SnapScroll() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("snap");
    return () => root.classList.remove("snap");
  }, []);
  return null;
}
