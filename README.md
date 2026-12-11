# סוגיות בעיון – מסכת סוכה (שאלון 6281)

אפליקציית לימוד אינטראקטיבית בעברית (RTL) הכוללת את ששת הסוגיות לבגרות בתלמוד במסכת סוכה: מקורות ראשוניים, סיכומי מהלך הלימוד, מדורי "על הסוגיה" ושאלות חזרה עם שמירה מקומית בדפדפן (`localStorage`).

---

## העלאה ל-GitHub

```bash
git init
git add .
git commit -m "Initial commit: Sukkah Sugyot 6281"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git
git push -u origin main
```

---

## פריסה ב-GitHub Pages (Deploy from a branch)

### אפשרות א׳: יצירת ענף `gh-pages` אוטומטית (מומלץ)
הפרויקט כולל קובץ Workflow (`.github/workflows/gh-pages-branch.yml`) שבונה את האפליקציה אוטומטית ודוחף את האתר הבנוי לענף `gh-pages`.
1. העלו את הקוד ל-GitHub לענף `main` (וודאו שתיקיית `.github/` כלולה).
2. המתינו כדקה שהפעולה בלשונית **Actions** תסתיים ותיצור את ענף `gh-pages`.
3. היכנסו ל-**Settings** ← **Pages**, בחרו **Deploy from a branch**, בחרו בענף **`gh-pages`** ובתיקייה **`/ (root)`**, ולחצו **Save**.

### אפשרות ב׳: פריסה ישירה מתיקיית `docs/` בענף `main`
אם תיקיית `docs/` לא קיימת אצלכם במאגר, הריצו מקומית:
```bash
npm install
npm run build
git add docs
git commit -m "Build docs for GitHub Pages"
git push
```
לאחר מכן ב-**Settings** ← **Pages** בחרו **Deploy from a branch** ← **`main`** ← **`/docs`** ← **Save**.

---

## פריסה ב-Render (Static Site)

הפרויקט כולל קובץ `render.yaml` המגדיר Static Site מוכן לפריסה.

### אפשרות א׳: Blueprint אוטומטי
1. התחברו ל-[Render](https://render.com) ולחצו על **New +** ← **Blueprint**.
2. חברו את מאגר ה-GitHub ואשרו את ההגדרות מקובץ `render.yaml`.

### אפשרות ב׳: הגדרה ידנית של Static Site
1. לחצו על **New +** ← **Static Site** ובחרו את מאגר ה-GitHub.
2. הגדירו את השדות הבאים:
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
3. לחצו על **Create Static Site**.

---

## הרצה מקומית לפיתוח

```bash
npm install
npm run dev
```

לבניית גרסת ייצור מקומית:

```bash
npm run build
npm run preview
```
