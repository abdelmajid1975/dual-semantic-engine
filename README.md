# Dual Semantic Generation Model Engine (v6 – 169 Comparative Roots)
## محرك التوليد الدلالي المزدوج (الإصدار السادس – 169 جذراً مقارناً)

![License](https://shields.io)
![Python](https://shields.io)
![Live Demo](https://shields.io)
![Database](https://shields.io)

A bilingual (English / Arabic) computational linguistics engine implementing the **Dual Semantic Generation Model (Visual–Phonetic)** for Semitic and Arabic roots. It decomposes roots into non-commutative geometric equations across **28 symbols** (22 foundational Semitic pictographs + 6 phonetic-visual modulated derivatives) and aligns them with **169 comparative roots** across Proto-Indo-European (PIE), Old Norse, Hebrew, Akkadian, and Amazigh.

محرك حوسبي مزدوج اللغة (عربي / إنجليزي) يطبق **نموذج التوليد الدلالي المزدوج (البصري - الصوتي)** للجذور العربية والسامية. يقوم المحرك بتفكيك الجذور إلى معادلات هندسية غير تبادلية عبر **28 رمزاً** (22 رمزاً سامياً أساسياً + 6 رموز محورة للروادف العربية)، مع قاعدة بيانات تضم **169 جذراً موثقاً** للمقارنة التأصيلية مع اللغات الهندو-أوروبية والإسكندنافية القديمة والسامية والأمازيغية.

---

### 🌐 التشغيل المباشر عبر المتصفح | Live Interactive Web App

Try the engine directly in your browser with instant `EN` / `AR` / `BOTH` language switching, reverse English search, and category browsing:
👉 **(https://abdelmajid1975.github.io/dual-semantic-engine/?v=6)**

---

### ✨ الميزات الجديدة في الإصدار المحدّث | Key Features

* **قاعدة بيانات شاملة (169 جذراً):** تغطي الجذور الأساسية، مصفوفات القطع والتفتيت، التقاطعات الإسكندنافية-العربية، دلالات الميم الموضعية، نظرية الحنجريات، الهندسة البصرية للوصل والفصل، وقوانين الامتداد الصرفي.
* **البحث العكسي بالإنجليزية (Reverse Search):** إمكانية البحث بالكلمات الإنجليزية والمقارنة (مثل `Milk`, `Earth`, `Horn`, `Call`) للوصول الفوري إلى الجذر العربي المقابل لها.
* **تصفح المصفوفات والفئات (Category Browser):** قائمة تفاعلية لتصفية واستعراض الجذور حسب الباب العلمي والمصفوفة الصوتية.
* **الاستكشاف العشوائي (Random Root Explorer):** استعراض فوري وعشوائي للجذور الموثقة بضغطة زر واحدة.

---

### 📐 المعادلة الرياضية الحاكمة | Governing Mathematical Equation

$$W = f(X_{\text{Cause}} \oplus Y_{\text{Mechanism}} \oplus [\alpha \cdot Z_{\text{Outcome}}])$$

* **$X$ (Position 1 – Agent):** Initial energy burst or spatial origin.
* **$Y$ (Position 2 – Mechanism):** Method of processing matter or directing motion.
* **$Z$ (Position 3 – Outcome):** Final stabilized form of the event.
* **$\alpha$ (Physical Transformation Coefficient):** Controls openness ($+1$), confinement ($-1$), thermal friction ($0$), or barrier rupture ($B$).
* **$\mu$ (Phonetic-Visual Modulation Operator):** Derives the 6 dotted Arabic consonants (`ت، خ، ذ، ض، ظ، غ`) from their base pictographs.

---

### 📂 هيكلية المستودع | Repository Structure

| File | Description (EN) | الوصف (AR) |
| :--- | :--- | :--- |
| `index.html` | Standalone interactive web interface with reverse search & category filters | واجهة الويب التفاعلية الكاملة مع البحث العكسي وتصفح الفئات |
| `db.js` | Comparative linguistic database containing 169 documented roots | قاعدة البيانات اللسانية المقارنة (169 جذراً موثقاً) |
| `VisualPhoneticEngine_v6.js` | Core visual-phonetic computational engine (v6) | المحرك البصري-الصوتي الأساسي (الإصدار السادس) |
| `semantic_engine.py` | Zero-dependency Python CLI & interactive bilingual engine | المحرك البرمجي بلغة بايثون (يعمل بدون مكتبات خارجية) |
| `README.md` | Bilingual project documentation & usage guide | الدليل التعريفي للمشروع وطريقة الاستخدام |
| `LICENSE` | Open-source MIT License | رخصة الاستخدام مفتوحة المصدر |

---

### 🚀 التشغيل السريع عبر بايثون | Quick Start (Python)

```bash
git clone https://github.com
cd abdelmajid1975.github.io

# Interactive mode / الوضع التفاعلي
python semantic_engine.py
```
