<!-- 1. استدعاء ملف المحرك الموحد v6 -->
<script src="VisualPhoneticEngine_v6.js"></script>

<!-- 2. كود الربط مع عناصر الواجهة والتحكم في اللغة -->
<script>
  document.addEventListener('DOMContentLoaded', () => {
    // تهيئة المحرك
    const engine = new VisualPhoneticEngine();
    
    // حالة اللغة الحالية ('en' | 'ar' | 'both')
    let currentLang = 'both'; 

    // --- ربط عناصر الواجهة (تأكد من مطابقة الـ IDs أو الـ Classes لملفك) ---
    const rootInput    = document.querySelector('input[type="text"], textarea'); // حقل إدخال الجذر
    const analyzeBtn   = document.getElementById('analyze-btn') || document.querySelector('button'); // زر التحليل
    const randomBtns   = document.querySelectorAll('.random-btn'); // أزرار عشوائي
    const exampleBtns  = document.querySelectorAll('.example-btn'); // أزرار الأمثلة
    const resultsBox   = document.getElementById('results-container'); // حاوية عرض النتائج

    // قائمة جذور عشوائية جاهزة للاختبار السريع
    const SAMPLE_ROOTS = ['ع ل م', 'ح ر م', 'ر ح م', 'خ ل ق', 'غ ف ر', 'ك س ر', 'ب ر ز', 'ص ل ب', 'ظ ل م', 'ف ت ن'];

    /**
     * دالة عرض النتائج في الصفحة حسب اللغة المختارة
     */
    function renderResult(rootText) {
      try {
        const data = engine.analyze(rootText);
        const { agent, mechanism, outcome } = data.components;

        // دالة مساعدة لتنسيق النص حسب اللغة
        const formatText = (arText, enText) => {
          if (currentLang === 'ar') return `<div dir="rtl">${arText}</div>`;
          if (currentLang === 'en') return `<div dir="ltr">${enText}</div>`;
          return `<div dir="ltr">${enText}</div><div dir="rtl" style="margin-top:4px; color:#444;">${arText}</div>`;
        };

        // بناء بطاقات النتيجة بنفس نمط واجهتك
        if (resultsBox) {
          resultsBox.innerHTML = `
            <!-- بطاقة المعادلة الرياضية -->
            <div class="card formula-card" dir="ltr" style="background:#f4f7fb; padding:15px; border-radius:12px; font-family:monospace; font-size:1.1em; margin-bottom:12px;">
              <strong>${data.formula}</strong>
              <div style="font-size:0.85em; color:#2b579a; margin-top:6px;">
                ${formatText(data.polarity.ar, data.polarity.en)}
              </div>
            </div>

            <!-- بطاقة التفسير اللغوي التلقائي (جديد في v6) -->
            <div class="card narrative-card" style="background:#eef6ff; padding:15px; border-radius:12px; margin-bottom:12px; border-right:4px solid #1e40af;">
              ${formatText(data.narrative.ar, data.narrative.en)}
            </div>

            <!-- 1. بطاقة الفاعل (X) -->
            <div class="card component-card" style="background:#fff; padding:15px; border-radius:12px; margin-bottom:10px; box-shadow:0 2px 5px rgba(0,0,0,0.05);">
              <span class="badge" style="background:#0284c7; color:#fff; padding:2px 8px; border-radius:6px;">${agent.symbol}</span>
              <h4>1. Agent (X) | الفاعل: ${agent.letter}</h4>
              ${formatText(agent.ar, agent.en)}
            </div>

            <!-- 2. بطاقة الآلية (Y) -->
            <div class="card component-card" style="background:#fff; padding:15px; border-radius:12px; margin-bottom:10px; box-shadow:0 2px 5px rgba(0,0,0,0.05);">
              <span class="badge" style="background:#0284c7; color:#fff; padding:2px 8px; border-radius:6px;">${mechanism.symbol}</span>
              <h4>2. Mechanism (Y) | الآلية: ${mechanism.letter}</h4>
              ${formatText(mechanism.ar, mechanism.en)}
            </div>

            <!-- 3. بطاقة النتيجة (Z) -->
            <div class="card component-card" style="background:#fff; padding:15px; border-radius:12px; margin-bottom:10px; box-shadow:0 2px 5px rgba(0,0,0,0.05);">
              <span class="badge" style="background:#0284c7; color:#fff; padding:2px 8px; border-radius:6px;">${outcome.symbol}</span>
              <h4>3. Outcome (Z) | النتيجة: ${outcome.letter}</h4>
              ${formatText(outcome.ar, outcome.en)}
            </div>
          `;
        }
      } catch (error) {
        alert(error.message);
      }
    }

    // --- تفعيل الأحداث (Event Listeners) ---

    // 1. عند الضغط على زر التحليل (Analyze)
    if (analyzeBtn) {
      analyzeBtn.addEventListener('click', () => {
        if (rootInput && rootInput.value.trim()) {
          renderResult(rootInput.value);
        }
      });
    }

    // 2. عند الضغط على أزرار عشوائي (Random)
    randomBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const randomRoot = SAMPLE_ROOTS[Math.floor(Math.random() * SAMPLE_ROOTS.length)];
        if (rootInput) rootInput.value = randomRoot;
        renderResult(randomRoot);
      });
    });

    // 3. عند النقر على أي مثال من الأمثلة الجاهزة
    exampleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const rootText = btn.textContent.trim();
        if (rootInput) rootInput.value = rootText;
        renderResult(rootText);
      });
    });

    // 4. دالة عامة لتبديل اللغة من أزرار الواجهة (EN / عربي / عربي + EN)
    window.setEngineLanguage = function(lang) {
      currentLang = lang;
      if (rootInput && rootInput.value.trim()) {
        renderResult(rootInput.value);
      }
    };
  });
</script>
