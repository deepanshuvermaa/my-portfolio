"use client";

import { useEffect, useState } from "react";

// The 404 page is prerendered once, so the address that led there is only known in the browser.
export default function RequestedPath() {
  const [path, setPath] = useState("");
  useEffect(() => setPath(decodeURI(location.pathname)), []);
  return (
    <span className="min-w-0 truncate normal-case text-foreground transition-opacity duration-300 ease-out" style={{ opacity: path ? 1 : 0 }}>
      {path || "/"}
    </span>
  );
}
