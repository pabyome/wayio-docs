(() => {
  const announcer = document.getElementById("live-announcer");
  const announce = (msg) => {
    if (!announcer) return;
    announcer.textContent = "";
    requestAnimationFrame(() => {
      announcer.textContent = msg;
    });
  };

  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.getAttribute("data-copy-target"));
      if (!target) return;
      const text = target.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = "Copied";
        announce("Copied snippet to clipboard.");
        window.setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch {
        announce("Could not copy automatically. Select the code block to copy.");
      }
    });
  });

  const tocLinks = Array.from(document.querySelectorAll(".toc a[href^='#']"));
  if (tocLinks.length > 0 && "IntersectionObserver" in window) {
    const map = new Map();
    tocLinks.forEach((a) => {
      const id = a.getAttribute("href").slice(1);
      const section = document.getElementById(id);
      if (section) map.set(section, a);
    });
    const setActive = (activeLink) => {
      tocLinks.forEach((a) => {
        if (a === activeLink) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActive(map.get(visible[0].target));
        }
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    map.forEach((_, section) => observer.observe(section));
  }
})();
