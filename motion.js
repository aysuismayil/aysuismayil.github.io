const $ = (s) => document.querySelector(s);
const menu = $("#menu"),
  links = $("#links"),
  toggle = $("#effects");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}
menu.onclick = () =>
  menu.setAttribute(
    "aria-expanded",
    menu.getAttribute("aria-expanded") !== "true",
  );
links.onclick = closeMenu;
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
const sections = [...links.querySelectorAll("a")];
function navigation() {
  const current = sections
    .filter((a) => $(a.hash).getBoundingClientRect().top <= innerHeight * 0.4)
    .pop();
  const bottom =
    innerHeight + scrollY >= document.documentElement.scrollHeight - 3;
  for (const a of sections) {
    if (a === (bottom ? sections.at(-1) : current))
      a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  }
}
navigation();
addEventListener("scroll", navigation, { passive: true });
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let enabled = !reduced.matches;
try {
  enabled = enabled && localStorage.aurora !== "off";
} catch {}
toggle.hidden = reduced.matches;
toggle.textContent = enabled ? "Motion on" : "Motion off";
toggle.setAttribute("aria-pressed", enabled);
toggle.onclick = () => {
  try {
    localStorage.aurora = enabled ? "off" : "on";
    location.reload();
  } catch {
    location.reload();
  }
};
reduced.addEventListener("change", () => location.reload());
const desktop = matchMedia("(min-width: 851px) and (pointer:fine)");
if (enabled) {
  const focus = $(".focus"),
    words = [
      "Mobile QA",
      "API testing",
      "GenAI evaluation",
      "Finding risks early",
    ];
  let i = 0;
  setInterval(async () => {
    if (document.hidden || focus.getBoundingClientRect().bottom < 0) return;
    await focus.animate([{ opacity: 1 }, { opacity: 0 }], 200).finished;
    focus.textContent = words[++i % words.length];
    focus.animate(
      [
        { opacity: 0, transform: "translateY(5px)" },
        { opacity: 1, transform: "none" },
      ],
      320,
    );
  }, 3200);
  if (desktop.matches) {
    const glow = document.createElement("div");
    glow.id = "glow";
    document.body.append(glow);
    addEventListener("pointermove", (e) => {
      glow.style.setProperty("--x", e.clientX + "px");
      glow.style.setProperty("--y", e.clientY + "px");
    });
    for (const el of document.querySelectorAll(".btn,.project-card")) {
      el.onpointermove = (e) => {
        const r = el.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        if (el.matches(".btn"))
          el.style.translate = x * 10 + "px " + y * 10 + "px";
        else {
          el.style.setProperty("--rx", -y * 4 + "deg");
          el.style.setProperty("--ry", x * 4 + "deg");
        }
      };
      el.onpointerleave = () => {
        el.style.translate = "";
        el.style.removeProperty("--rx");
        el.style.removeProperty("--ry");
      };
    }
    if (!navigator.connection?.saveData && (navigator.deviceMemory || 8) >= 4) {
      const lazy = new IntersectionObserver(([entry], observer) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("./glass.js").catch(() => {});
      });
      lazy.observe($("#glass"));
    }
  }
  document.querySelectorAll(".mask span").forEach((word, i) => {
    word.animate(
      [{ transform: "translateY(105%)" }, { transform: "translateY(0)" }],
      {
        duration: 490,
        delay: i * 40,
        easing: "cubic-bezier(.2,.8,.2,1)",
        fill: "backwards",
      },
    );
  });
  animatePage().catch(() => {});
}
async function animatePage() {
  const cdn = "https://cdn.jsdelivr.net/npm/";
  const { gsap } = await import(cdn + "gsap@3.12.5/index.js");
  const { ScrollTrigger } = await import(cdn + "gsap@3.12.5/ScrollTrigger.js");
  gsap.registerPlugin(ScrollTrigger);
  gsap.to(document.body, {
    "--h": "65deg",
    scrollTrigger: { start: 0, end: "max", scrub: true },
  });
  for (const node of document.querySelectorAll(
    ".reveal,.cert-card,.stats strong",
  )) {
    const trigger = { trigger: node, start: "top 95%", once: true };
    if (node.matches("strong")) {
      const value = parseInt(node.textContent),
        suffix = node.textContent.slice(1);
      gsap.fromTo(
        { n: value },
        { n: 0 },
        {
          n: value,
          duration: 0.65,
          scrollTrigger: trigger,
          onUpdate() {
            node.textContent = Math.round(this.targets()[0].n) + suffix;
          },
        },
      );
    } else
      gsap.from(node, {
        y: 32,
        opacity: 0.18,
        scale: 0.985,
        duration: 0.65,
        scrollTrigger: trigger,
        clearProps: "transform,opacity",
      });
  }
  if (!desktop.matches) return;
  gsap.to(".art", {
    yPercent: 12,
    rotation: 5,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
  const { default: Lenis } = await import(cdn + "lenis@1.1.20/dist/lenis.mjs");
  const lenis = new Lenis({ lerp: 0.14 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
}
