# 🚀 Quick Deploy Guide - Musica y Buenas Vibras 2026

**De wijzigingen zijn lokaal gemaakt maar nog niet live.**

---

## ✅ **Wat Er Is Gedaan (Lokaal):**

1. ✅ `musica-y-buenas-vibras.html` - Event landing page gemaakt
2. ✅ `index.html` - Netherlands button geüpdatet naar link
3. ✅ Icon veranderd: ❌ → 🎵
4. ✅ Tooltip: "Coming Soon" → "September 2026"

---

## 🚀 **Deploy Opties:**

### **Optie A: Direct Upload naar Netlify (Snelst)**

1. **Open Netlify Dashboard:**
   - Ga naar https://app.netlify.com
   - Selecteer je HRTMN site

2. **Drag & Drop Deploy:**
   - Ga naar "Deploys" tab
   - Sleep deze bestanden naar "Drop to upload":
     - `musica-y-buenas-vibras.html`
     - `index.html` (updated versie)

3. **Klaar!**
   - Netlify deploy automatisch
   - Live in 30 seconden

---

### **Optie B: Via Git (Als je Git wilt gebruiken)**

```bash
# 1. Git remote toevoegen (eenmalig)
cd C:\Users\rwnhr\.gemini\antigravity\scratch\hrtmn-landing
git remote add origin https://github.com/jouw-username/hrtmn-landing.git

# 2. Commit en push
git add .
git commit -m "Add Musica y Buenas Vibras 2026 event page"
git push -u origin master
```

---

### **Optie C: Netlify CLI (Als je Netlify CLI hebt)**

```bash
cd C:\Users\rwnhr\.gemini\antigravity\scratch\hrtmn-landing
netlify deploy --prod
```

---

## 📁 **Bestanden om te Uploaden:**

### **Nieuw:**
- `musica-y-buenas-vibras.html`

### **Geüpdatet:**
- `index.html` (Netherlands button is nu een link)

---

## ✅ **Na Deploy - Checklist:**

1. [ ] Ga naar https://teamhrtmn.nl
2. [ ] Klik op Netherlands button (🎵 icon)
3. [ ] Moet openen: `musica-y-buenas-vibras.html`
4. [ ] Test waitlist formulier
5. [ ] Check mobile responsive

---

## 🎯 **Verwacht Resultaat:**

**Voor:**
- Netherlands button: ❌ "Coming Soon" (popup)

**Na:**
- Netherlands button: 🎵 "September 2026" (link naar event page)

---

## 🚨 **Als Het Nog Steeds "Coming Soon" Toont:**

Dit betekent dat de oude versie nog cached is. Oplossingen:

1. **Hard Refresh:**
   - Windows: `Ctrl + Shift + R`
   - Mac: `Cmd + Shift + R`

2. **Clear Cache:**
   - Browser cache legen
   - Incognito mode proberen

3. **Netlify Cache:**
   - Netlify dashboard → "Deploys" → "Trigger deploy" → "Clear cache and deploy"

---

## 💡 **Snelste Methode:**

**Drag & Drop in Netlify:**
1. Open Netlify dashboard
2. Ga naar je site
3. Deploys tab
4. Sleep `musica-y-buenas-vibras.html` en `index.html`
5. Wacht 30 seconden
6. Hard refresh browser
7. ✅ Done!

---

**Wil je dat ik je help met de deploy via Netlify dashboard?** 🚀
