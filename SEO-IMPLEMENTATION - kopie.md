# SEO Meta Tags - Add to <head> section

Add these meta tags right after the existing <meta charset> and <meta viewport> tags:

```html
<!-- SEO Meta Tags -->
<meta name="description" content="HRTMN - International DJ bringing Bachata & Merengue vibes from TikTok Live to clubs worldwide. Join the global movement where Latin music meets street culture.">
<meta name="keywords" content="HRTMN, DJ, Bachata, Merengue, Latin Music, TikTok DJ, Dominican Music, Spanish Music, Netherlands DJ, International DJ">
<meta name="author" content="Team HRTMN">
<link rel="canonical" href="https://teamhrtmn.nl/">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://teamhrtmn.nl/">
<meta property="og:title" content="HRTMN | Musica y Buenas Vibras - International DJ">
<meta property="og:description" content="Building a global movement where Bachata & Merengue meet street culture. From TikTok Live to packed clubs worldwide.">
<meta property="og:image" content="https://teamhrtmn.nl/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="nl_NL">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:locale:alternate" content="es_ES">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:url" content="https://teamhrtmn.nl/">
<meta name="twitter:title" content="HRTMN | Musica y Buenas Vibras">
<meta name="twitter:description" content="International DJ bringing Bachata & Merengue vibes from TikTok Live to clubs worldwide.">
<meta name="twitter:image" content="https://teamhrtmn.nl/og-image.png">
<meta name="twitter:site" content="@hrtmnofficial">
<meta name="twitter:creator" content="@hrtmnofficial">

<!-- Additional Meta -->
<meta name="theme-color" content="#E91E8C">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="format-detection" content="telephone=no">

<!-- Preconnect for Performance -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://open.spotify.com">
<link rel="dns-prefetch" href="https://tiktok.com">
```

---

# JSON-LD Structured Data - Add before </head>

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "name": "Team HRTMN",
      "url": "https://teamhrtmn.nl",
      "logo": "https://teamhrtmn.nl/logo.png",
      "sameAs": [
        "https://tiktok.com/@hrtmnofficial",
        "https://instagram.com/hrtmnofficial",
        "https://youtube.com/@hrtmnofficial"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "email": "info@teamhrtmn.nl",
        "contactType": "Customer Service"
      }
    },
    {
      "@type": "Person",
      "name": "HRTMN",
      "jobTitle": "DJ & Music Producer",
      "genre": ["Bachata", "Merengue", "Latin Music"],
      "url": "https://teamhrtmn.nl",
      "sameAs": [
        "https://tiktok.com/@hrtmnofficial",
        "https://instagram.com/hrtmnofficial",
        "https://youtube.com/@hrtmnofficial"
      ]
    },
    {
      "@type": "WebSite",
      "name": "HRTMN",
      "url": "https://teamhrtmn.nl",
      "description": "International DJ bringing Bachata & Merengue vibes from TikTok Live to clubs worldwide",
      "inLanguage": ["nl", "en", "es", "de"]
    }
  ]
}
</script>
```

---

# Update Contact Email in Footer

Find this line in the footer:
```html
<a href="mailto:info@teamhrtmn.nl"
```

Make sure it says `info@teamhrtmn.nl` (should already be correct based on the live site).

---

# Image Alt Text Improvements

Add/update these alt attributes:

```html
<!-- Logo -->
<img src="logo.png" alt="HRTMN - International DJ Logo" class="logo-img" loading="lazy">

<!-- Landmark buttons -->
<button class="landmark-btn" title="Netherlands" data-tooltip="Coming Soon"
    style="background-image: url('btn-netherlands.png')" 
    onclick="toggleInfo(this)"
    aria-label="Netherlands - Coming Soon">
    
<!-- Repeat for other buttons with appropriate labels -->
```

---

# Performance Optimizations

1. Add `loading="lazy"` to all images (already done for logo)
2. Add `rel="noopener noreferrer"` to external links (already done)
3. Consider adding `fetchpriority="high"` to hero image/logo

---

# Language Tags

Update the <html> tag:
```html
<html lang="nl">
```

Add alternate language links in <head>:
```html
<link rel="alternate" hreflang="nl" href="https://teamhrtmn.nl/">
<link rel="alternate" hreflang="en" href="https://teamhrtmn.nl/">
<link rel="alternate" hreflang="es" href="https://teamhrtmn.nl/">
<link rel="alternate" hreflang="de" href="https://teamhrtmn.nl/">
<link rel="alternate" hreflang="x-default" href="https://teamhrtmn.nl/">
```
