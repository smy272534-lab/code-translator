(() => {
  const sourceLangSelect = document.getElementById("sourceLang");
  const targetLangSelect = document.getElementById("targetLang");
  const swapLangsBtn = document.getElementById("swapLangsBtn");
  const translateBtn = document.getElementById("translateBtn");
  const clearSourceBtn = document.getElementById("clearSourceBtn");
  const copyTargetBtn = document.getElementById("copyTargetBtn");

  const sourceCodeArea = document.getElementById("sourceCode");
  const targetCodeArea = document.getElementById("targetCode");
  const sourceEditorTitle = document.getElementById("sourceEditorTitle");
  const targetEditorTitle = document.getElementById("targetEditorTitle");
  const statusBadge = document.getElementById("statusBadge");

  const differencesList = document.getElementById("differencesList");
  const importantNotesList = document.getElementById("importantNotesList");

  const LANG_LABELS = {
    cpp: "C++",
    java: "Java",
    python: "Python",
    javascript: "JavaScript",
    csharp: "C#"
  };

  function updateEditorHeaders() {
    const src = sourceLangSelect.value;
    const tgt = targetLangSelect.value;
    sourceEditorTitle.textContent = `الكود المصدر (${LANG_LABELS[src] || src})`;
    targetEditorTitle.textContent = `الكود المحوّل (${LANG_LABELS[tgt] || tgt})`;
  }

  function renderList(listElement, items) {
    if (!listElement) return;
    listElement.innerHTML = "";

    items.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      listElement.appendChild(li);
    });
  }

  function showSuccessBadge() {
    if (!statusBadge) return;
    statusBadge.classList.add("visible");
  }

  function hideSuccessBadge() {
    if (!statusBadge) return;
    statusBadge.classList.remove("visible");
  }

  function runTranslation() {
    const src = sourceLangSelect.value;
    const tgt = targetLangSelect.value;
    const rawCode = sourceCodeArea.value;

    if (!rawCode.trim()) {
      sourceCodeArea.value = window.CodeTranslator.getSampleCode(src);
    }

    const result = window.CodeTranslator.convertCode(
      sourceCodeArea.value,
      src,
      tgt
    );

    targetCodeArea.value = result.convertedCode;
    renderList(differencesList, result.differences);
    renderList(importantNotesList, result.notes);
    showSuccessBadge();
  }

  // تهيئة أولية بكود نموذجي لـ C++
  updateEditorHeaders();
  sourceCodeArea.value = window.CodeTranslator.getSampleCode(sourceLangSelect.value);

  sourceLangSelect.addEventListener("change", () => {
    updateEditorHeaders();
    hideSuccessBadge();
  });

  targetLangSelect.addEventListener("change", () => {
    updateEditorHeaders();
    hideSuccessBadge();
  });

  swapLangsBtn.addEventListener("click", () => {
    const prevSource = sourceLangSelect.value;
    sourceLangSelect.value = targetLangSelect.value;
    targetLangSelect.value = prevSource;

    if (targetCodeArea.value.trim()) {
      sourceCodeArea.value = targetCodeArea.value;
      targetCodeArea.value = "";
    }

    updateEditorHeaders();
    hideSuccessBadge();
  });

  translateBtn.addEventListener("click", runTranslation);

  clearSourceBtn.addEventListener("click", () => {
    sourceCodeArea.value = "";
    targetCodeArea.value = "";
    hideSuccessBadge();
    renderList(differencesList, [
      "اضغط على تحويل الكود لعرض الفروقات البنيوية والبرمجية بين اللغتين."
    ]);
    renderList(importantNotesList, [
      "ستظهر هنا الملاحظات المتعلقة بالذاكرة، الأنواع، التنفيذ، أو التنسيق."
    ]);
  });

  copyTargetBtn.addEventListener("click", async () => {
    const textToCopy = targetCodeArea.value;
    if (!textToCopy.trim()) return;

    try {
      await navigator.clipboard.writeText(textToCopy);
      copyTargetBtn.textContent = "✓ تم النسخ";
      copyTargetBtn.classList.add("copied");

      setTimeout(() => {
        copyTargetBtn.textContent = "نسخ الكود";
        copyTargetBtn.classList.remove("copied");
      }, 1800);
    } catch {
      targetCodeArea.select();
      document.execCommand("copy");
    }
  });
})();

const aboutSection = document.getElementById("aboutMeSection");
  const aboutTypingText = document.getElementById("aboutTypingText");
  const replayTypingBtn = document.getElementById("replayTypingBtn");

  // غيّر هذا النص إلى النبذة الخاصة بك
  const ABOUT_BIO = 
  "انا الطالب صديق هاشم أدرس نظم معلومات مهاراتي تطوير واجهات الويب العصريه و بناء مشاريع مدعومه بالذكاء الاصطناعي المتقدم و تقنياته";

  let typingTimer = null;
  let hasStartedTyping = false;

  function startTypewriter(text = ABOUT_BIO, speedMs = 85) {
    if (!aboutTypingText) return;

    if (typingTimer) {
      clearInterval(typingTimer);
      typingTimer = null;
    }

    aboutTypingText.textContent = "";
    let index = 0;

    typingTimer = setInterval(() => {
      aboutTypingText.textContent += text.charAt(index);
      index += 1;

      if (index >= text.length) {
        clearInterval(typingTimer);
        typingTimer = null;
      }
    }, speedMs);
  }

  if (aboutSection && aboutTypingText) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasStartedTyping) {
              hasStartedTyping = true;
              startTypewriter();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(aboutSection);
    } else {
      startTypewriter();
    }
  }

  replayTypingBtn?.addEventListener("click", () => {
    hasStartedTyping = true;
    startTypewriter();
  });

