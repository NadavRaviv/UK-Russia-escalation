import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RecordGlance, mountRecordGlance } from "./RecordGlance";
import { bootBits } from "./bits-boot";

function boot() {
  const root = document.getElementById("ukru-affectui");
  if (root && root.dataset.mounted !== "1") {
    root.dataset.mounted = "1";
    const page = mountRecordGlance(root);
    createRoot(root).render(
      <StrictMode>
        <RecordGlance page={page} />
      </StrictMode>,
    );
  }
  bootBits();
}

function start() {
  // Page scripts after this file still set language and paint the record.
  window.setTimeout(boot, 0);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}
