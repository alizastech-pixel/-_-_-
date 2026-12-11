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

הפרויקט בנוי כך שתיקיית `docs/` מתעדכנת אוטומטית בכל הרצת `npm run build` ומוכנה לפריסה ישירה מתוך הענף (כולל קובץ `.nojekyll` ונתיבים יחסיים `base: './'`).

1. העלו את הקוד ל-GitHub לענף `main` (וודאו שתיקיית `docs/` כלולה).
2. היכנסו במאגר ל-**Settings** ← **Pages**.
3. תחת **Build and deployment** ← **Source**, בחרו **Deploy from a branch**.
4. בחרו בענף **`main`** ובתיקייה **`/docs`**, ולחצו **Save**.
5. לאחר כדקה האתר יהיה זמין בכתובת:
   `https://<USERNAME>.github.io/<REPO_NAME>/`

> הערה: אם ביצעתם שינויים בקוד בעתיד, הריצו `npm run build` לפני הדחיפה ל-GitHub כדי לעדכן את תיקיית `docs/`.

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
