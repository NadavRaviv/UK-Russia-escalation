import { StrictMode, useLayoutEffect, useRef, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import AnimatedContent from "./react-bits/AnimatedContent/AnimatedContent";
import CountUp from "./react-bits/CountUp/CountUp";
import SplitText from "./react-bits/SplitText/SplitText";
import "./react-bits/bits.css";

type Mount = { host: HTMLElement; root: Root };

const mounts: Mount[] = [];
const counted = new WeakSet<HTMLElement>();

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function pageLang(): "en" | "he" {
  return document.documentElement.lang === "he" ? "he" : "en";
}

function mount(host: HTMLElement, node: ReactNode) {
  const root = createRoot(host);
  root.render(<StrictMode>{node}</StrictMode>);
  mounts.push({ host, root });
}

function sweep() {
  for (let i = mounts.length - 1; i >= 0; i -= 1) {
    const item = mounts[i];
    if (item.host.isConnected) continue;
    item.root.unmount();
    mounts.splice(i, 1);
  }
}

function headline(): HTMLElement | null {
  return (
    document.querySelector<HTMLElement>("#hero h1") ||
    document.querySelector<HTMLElement>("header.hero h1") ||
    document.querySelector<HTMLElement>(".context h1")
  );
}

function enhanceHeadline() {
  const h1 = headline();
  if (!h1 || h1.dataset.bitsSplit === "1") return;
  const text = (h1.textContent || "").replace(/\s+/g, " ").trim();
  if (!text) return;
  if (reducedMotion()) {
    h1.dataset.bitsSplit = "1";
    return;
  }

  const lang = pageLang();
  h1.dataset.bitsSplit = "1";
  h1.setAttribute("aria-label", text);
  const host = document.createElement("span");
  host.className = "ukru-split-host";
  host.setAttribute("aria-hidden", "true");
  h1.replaceChildren(host);

  const restore = window.setTimeout(() => {
    if (!host.isConnected) return;
    if (host.querySelector(".split-word, .split-char")) return;
    h1.textContent = text;
    h1.removeAttribute("aria-label");
    delete h1.dataset.bitsSplit;
  }, 2200);

  mount(
    host,
    <SplitText
      tag="span"
      text={text}
      className="ukru-split"
      splitType="words"
      effect="rise"
      trigger="load"
      delay={lang === "he" ? 70 : 55}
      duration={0.72}
      from={{ opacity: 0, y: 28 }}
      to={{ opacity: 1, y: 0 }}
      textAlign={lang === "he" ? "right" : "left"}
      onLetterAnimationComplete={() => window.clearTimeout(restore)}
    />,
  );
}

function parseLeadingNumber(raw: string): { value: number; decimals: number; suffix: string } | null {
  const text = raw.trim();
  const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(text);
  if (!match) return null;
  const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
  return { value: Number(match[1]), decimals, suffix: match[2] };
}

function enhanceCount(el: HTMLElement) {
  if (counted.has(el) || el.dataset.bitsCount === "1") return;
  const parsed = parseLeadingNumber(el.textContent || "");
  if (!parsed) return;
  counted.add(el);
  el.dataset.bitsCount = "1";
  if (reducedMotion()) return;

  const finalText = (el.textContent || "").trim();
  const host = document.createElement("span");
  host.className = "ukru-count-host";
  el.replaceChildren(host);
  mount(
    host,
    <>
      <span className="ukru-sr">{finalText}</span>
      <span aria-hidden="true">
        <CountUp
          to={parsed.value}
          from={0}
          duration={1.8}
          decimals={parsed.decimals}
          suffix={parsed.suffix}
          trigger="load"
        />
      </span>
    </>,
  );
}

function enhanceCounts() {
  document.querySelectorAll<HTMLElement>("#roDanger, #roImpact").forEach(enhanceCount);
  document.querySelectorAll<HTMLElement>(".lane .stat .v").forEach(enhanceCount);
}

function Adopt({ node }: { node: HTMLElement }) {
  const slot = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = slot.current;
    if (!box) return;
    box.appendChild(node);
  }, [node]);
  return <div ref={slot} className="ukru-adopt" />;
}

function riseSelector() {
  if (document.getElementById("home")) return ".choices > .choice";
  if (document.getElementById("bands")) return "#bands > .band";
  if (document.getElementById("ladderBar")) return "#ladderBar > .ladder-seg";
  return "";
}

function enhanceRises() {
  if (reducedMotion()) return;
  const selector = riseSelector();
  if (!selector) return;
  const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector));
  nodes.forEach((node, index) => {
    if (node.parentElement?.classList.contains("ukru-rise")) return;
    const parent = node.parentElement;
    if (!parent) return;
    const host = document.createElement("div");
    host.className = "ukru-rise";
    parent.insertBefore(host, node);
    mount(
      host,
      <AnimatedContent
        className="ukru-rise__motion"
        distance={56}
        duration={0.7}
        delay={index * 0.1}
        threshold={0.12}
        ease="power3.out"
      >
        <Adopt node={node} />
      </AnimatedContent>,
    );
  });
}

function revealStuck() {
  document.querySelectorAll<HTMLElement>(".ukru-rise__motion").forEach((el) => {
    if (getComputedStyle(el).visibility === "hidden") el.style.visibility = "visible";
  });
}

let scheduled = 0;

function enhance() {
  sweep();
  enhanceHeadline();
  enhanceCounts();
  enhanceRises();
}

function schedule() {
  window.clearTimeout(scheduled);
  scheduled = window.setTimeout(enhance, 40);
}

export function bootBits() {
  if (document.documentElement.dataset.ukruBits === "1") return;
  document.documentElement.dataset.ukruBits = "1";
  enhance();
  window.setTimeout(revealStuck, 2400);

  const observer = new MutationObserver((records) => {
    const ours = records.every((record) => {
      const node = record.target instanceof Element ? record.target : record.target.parentElement;
      return Boolean(node?.closest(".ukru-split-host, .ukru-count-host, .ukru-rise, #ukru-affectui"));
    });
    if (!ours) schedule();
  });
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["lang"],
  });
}
