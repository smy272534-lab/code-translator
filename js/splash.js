(() => {
  const splashScreen = document.getElementById("splashScreen");
  const fallingIconsLayer = document.getElementById("fallingIconsLayer");
  const enterAppBtn = document.getElementById("enterAppBtn");
  const replaySplashBtn = document.getElementById("replaySplashBtn");

  // رموز لغات البرمجة بأسلوب VS Code
  const VS_CODE_LANG_BADGES = [
    { label: "C++", color: "#1D4ED8" },
    { label: "JV", color: "#B45309" },
    { label: "PY", color: "#059669" },
    { label: "JS", color: "#D97706" },
    { label: "C#", color: "#6D28D9" },
    { label: "TS", color: "#2563EB" },
    { label: "HTML", color: "#EA580C" },
    { label: "CSS", color: "#0284C7" },
    { label: "GO", color: "#0D9488" },
    { label: "RS", color: "#334155" }
  ];

  let isInitialized = false;

  function createFallingIcons() {
    if (!fallingIconsLayer || isInitialized) return;
    isInitialized = true;

    const totalIcons = 26;

    for (let i = 0; i < totalIcons; i++) {
      const badgeData = VS_CODE_LANG_BADGES[i % VS_CODE_LANG_BADGES.length];
      const iconEl = document.createElement("span");

      iconEl.className = "falling-lang-icon";
      iconEl.textContent = badgeData.label;
      iconEl.style.color = badgeData.color;

      // توزيع أفقي وسرعات وتأخيرات متباينة لتساقط طبيعي
      const leftPercent = ((i * 3.85) + (Math.random() * 2.5)) % 96;
      const durationSec = 5.5 + (i % 5) * 1.15;
      const delaySec = -((i * 0.65) % durationSec);

      iconEl.style.left = `${leftPercent}%`;
      iconEl.style.animationDuration = `${durationSec}s`;
      iconEl.style.animationDelay = `${delaySec}s`;

      fallingIconsLayer.appendChild(iconEl);
    }
  }

  function hideSplash() {
    if (!splashScreen) return;
    splashScreen.classList.add("hidden");
  }

  function showSplash() {
    if (!splashScreen) return;
    createFallingIcons();
    splashScreen.classList.remove("hidden");
  }

  createFallingIcons();

  enterAppBtn?.addEventListener("click", hideSplash);
  replaySplashBtn?.addEventListener("click", showSplash);
})();




(() => {
  const topbarFallingIcons = document.getElementById("topbarFallingIcons");
  const TOPBAR_LANG_BADGES = [
    { label: "C++", color: "#1D4ED8" },
    { label: "JV", color: "#B45309" },
    { label: "PY", color: "#059669" },
    { label: "JS", color: "#D97706" },
    { label: "C#", color: "#6D28D9" },
    { label: "TS", color: "#2563EB" },
    { label: "HTML", color: "#EA580C" },
    { label: "CSS", color: "#0284C7" },
    { label: "GO", color: "#0D9488" },
    { label: "RS", color: "#334155" }
  ];

  if (!topbarFallingIcons) return;

  const topbarCount = 14;
  for (let i = 0; i < topbarCount; i++) {
    const badgeData = TOPBAR_LANG_BADGES[i % TOPBAR_LANG_BADGES.length];
    const miniIcon = document.createElement("span");

    miniIcon.className = "topbar-falling-icon";
    miniIcon.textContent = badgeData.label;
    miniIcon.style.color = badgeData.color;

    const leftPercent = ((i * 7.1) + (Math.random() * 3)) % 95;
    const durationSec = 2.6 + (i % 4) * 0.65;
    const delaySec = -((i * 0.35) % durationSec);

    miniIcon.style.left = `${leftPercent}%`;
    miniIcon.style.animationDuration = `${durationSec}s`;
    miniIcon.style.animationDelay = `${delaySec}s`;

    topbarFallingIcons.appendChild(miniIcon);
  }
})();



(() => {
  const aboutFallingIcons = document.getElementById("aboutFallingIcons");
  const ABOUT_LANG_BADGES = [
    { label: "C++", color: "#1D4ED8" },
    { label: "JV", color: "#B45309" },
    { label: "PY", color: "#059669" },
    { label: "JS", color: "#D97706" },
    { label: "C#", color: "#6D28D9" },
    { label: "TS", color: "#2563EB" },
    { label: "HTML", color: "#EA580C" },
    { label: "CSS", color: "#0284C7" },
    { label: "SQL", color: "#0D9488" },
    { label: "CLD", color: "#334155" }
  ];

  if (!aboutFallingIcons) return;

  const aboutCount = 12;
  for (let i = 0; i < aboutCount; i++) {
    const badgeData = ABOUT_LANG_BADGES[i % ABOUT_LANG_BADGES.length];
    const miniIcon = document.createElement("span");

    miniIcon.className = "about-falling-icon";
    miniIcon.textContent = badgeData.label;
    miniIcon.style.color = badgeData.color;

    const leftPercent = ((i * 8.2) + (Math.random() * 2.5)) % 95;
    const durationSec = 3.2 + (i % 4) * 0.7;
    const delaySec = -((i * 0.4) % durationSec);

    miniIcon.style.left = `${leftPercent}%`;
    miniIcon.style.animationDuration = `${durationSec}s`;
    miniIcon.style.animationDelay = `${delaySec}s`;

    aboutFallingIcons.appendChild(miniIcon);
  }
})();