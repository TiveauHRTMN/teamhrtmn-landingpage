# 🚨 NETLIFY FUNCTION DEPLOYMENT FIX

## Het Probleem
De `netlify/functions/subscribe.js` wordt NIET geüpload naar Netlify.
Dit is waarom het formulier niet werkt (404 error).

## ✅ De Oplossing - Stap voor Stap

### Methode 1: Handmatig Controleren (AANBEVOLEN)

1. **Open de map:**
   ```
   C:\Users\rwnhr\.gemini\antigravity\scratch\hrtmn-landing
   ```

2. **Check of je deze structuur ziet:**
   ```
   hrtmn-landing/
   ├── index.html
   ├── enhancements.css
   ├── logo.png
   ├── netlify/              ← DIT MOET ER ZIJN!
   │   └── functions/
   │       └── subscribe.js
   └── (andere bestanden)
   ```

3. **Als je de `netlify` map NIET ziet:**
   - Klik bovenaan op "View" (Beeld)
   - Vink aan: "Hidden items" (Verborgen items)
   - Nu zou je de `netlify` map moeten zien

4. **Selecteer ALLES:**
   - Druk `Ctrl+A` (selecteert ALLES, ook verborgen mappen)
   - Of selecteer handmatig:
     - index.html
     - enhancements.css
     - Alle afbeeldingen
     - **netlify map** ← BELANGRIJK!
     - Alle andere bestanden

5. **Upload naar Netlify:**
   - Sleep ALLES naar https://app.netlify.com/sites/friendly-gaufre-1300c4/deploys
   - Wacht tot deployment klaar is

### Methode 2: Via Command Line (Als Methode 1 niet lukt)

1. Open PowerShell in de map:
   - Ga naar `C:\Users\rwnhr\.gemini\antigravity\scratch\hrtmn-landing`
   - Shift + Rechtsklik in de map
   - Kies "Open PowerShell window here"

2. Run dit commando:
   ```powershell
   Get-ChildItem -Force | Select-Object Name, Mode
   ```

3. Check of je `netlify` ziet in de lijst

4. Als je het ziet, maak een nieuwe ZIP:
   ```powershell
   Compress-Archive -Path * -DestinationPath "$env:USERPROFILE\Downloads\hrtmn-complete.zip" -Force
   ```

5. Pak de ZIP uit en upload ALLES

### Methode 3: Netlify CLI (Meest Betrouwbaar)

1. Installeer Netlify CLI:
   ```powershell
   npm install -g netlify-cli
   ```

2. Login:
   ```powershell
   netlify login
   ```

3. Deploy:
   ```powershell
   cd C:\Users\rwnhr\.gemini\antigravity\scratch\hrtmn-landing
   netlify deploy --prod --dir .
   ```

## ✅ Hoe Check Je of het Werkt

Na deployment, test deze URL:
```
https://friendly-gaufre-1300c4.netlify.app/.netlify/functions/subscribe
```

**Verwacht resultaat:**
- ❌ NIET: 404 Page Not Found
- ✅ WEL: `{"error":"Method not allowed"}` (dit is goed!)

Als je de error message ziet, werkt de functie!

## 🧪 Test het Formulier

1. Ga naar https://teamhrtmn.nl
2. Scroll naar "🔥 Join the Movement"
3. Vul email in: `test@example.com`
4. Klik "I'm In! 🚀"
5. Verwacht: "🔥 Welcome to the familia!"

---

**TIP:** De `netlify` map is vaak verborgen in Windows.
Zorg dat je "Hidden items" aanvinkt in Windows Explorer!
