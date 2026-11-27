"use client";

import { useEffect, useState } from "react";

/** Current year, resolved on the client so the page can stay statically rendered. */
export default function Year() {
  const [year, setYear] = useState("");
  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);
  return <span suppressHydrationWarning>{year}</span>;
}
