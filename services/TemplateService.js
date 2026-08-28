import { siteConfig } from "../config/siteConfig.js";
import { JsonLdService } from "./JsonLdService.js";
import { renderBadge, renderButton, renderFaqList } from "../views/components.js";

export class TemplateService {
  static renderFullPage() {
    const jsonLdData = JSON.stringify(JsonLdService.generateSchema());

    return `<!DOCTYPE html>
<html lang="es-CO">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>FloWeb | Agencia Shopify Partner Medellín & Colombia | E-commerce que sí vende</title>

<meta name="description" content="${siteConfig.description}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${siteConfig.url}">

<meta property="og:type" content="website">
<meta property="og:locale" content="es_CO">
<meta property="og:site_name" content="${siteConfig.name}">
<meta property="og:title" content="${siteConfig.name} | ${siteConfig.tagline}">
<meta property="og:description" content="${siteConfig.description}">
<meta property="og:url" content="${siteConfig.url}">
<meta property="og:image" content="${siteConfig.ogImage}">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Syne:wght@700;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/styles.css">

<script type="application/ld+json">${jsonLdData}</script>
</head>
<body>

<a href="${siteConfig.whatsappUrl}" class="wa-float" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp FloWeb">
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
  <span>Escríbenos ahora</span>
</a>

<header class="navbar">
  <div class="container nav-container">
    <a class="logo" href="/" aria-label="${siteConfig.name} Inicio">
      <div class="logo-icon">
        <img src="${siteConfig.ogImage}" alt="${siteConfig.name} Logo" width="36" height="36" loading="eager">
      </div>
      <span>Flo<em>Web</em></span>
    </a>
    <div class="shopify-partner-pill"><span class="shopify-dot"></span>Shopify Partner</div>
    <nav>
      <ul class="nav-links">
        <li><a href="#shopify">Shopify</a></li>
        <li><a href="#servicios">Servicios</a></li>
        <li><a href="#preguntas">FAQ</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>
    </nav>
    ${renderButton({ text: "Diagnóstico Gratis →", href: siteConfig.whatsappUrl, variant: "shopify", style: "padding:10px 20px;font-size:.82rem" })}
  </div>
</header>

<main>
  <section class="hero">
    <div class="hero-blob blob-1"></div>
    <div class="hero-blob blob-2"></div>
    <div class="container">
      <div class="hero-tag"><span class="hero-tag-dot"></span>Agencia Shopify Partner · Medellín & Colombia 🇨🇴</div>
      <h1>Agencia <span class="sh">Shopify</span> Partner en Colombia.<br><em>E-commerce que sí vende.</em></h1>
      <p class="hero-subtitle">Diseñamos, migramos y escalamos tu tienda virtual con Shopify. Expertos en integración de pasarelas locales (PSE, Nequi, Mercado Pago), optimización PageSpeed y posicionamiento SEO.</p>
      <div class="hero-actions">
        ${renderButton({ text: "Cotizar Tienda Shopify →", href: siteConfig.whatsappUrl, variant: "shopify" })}
        ${renderButton({ text: "¿Por qué Shopify?", href: "#shopify", variant: "ghost" })}
      </div>
    </div>
  </section>

  <section id="preguntas" class="section">
    <div class="container">
      <div class="section-header text-center">
        ${renderBadge({ text: "❓ Preguntas Frecuentes", variant: "teal" })}
        <h2>Respuestas Clave sobre<br><em>Desarrollo Shopify y SEO</em></h2>
        <p>Resolvemos las dudas más habituales sobre creación de tiendas virtuales y posicionamiento en Google.</p>
      </div>
      ${renderFaqList()}
    </div>
  </section>
</main>

<footer class="footer-bar">
  <div class="container">
    <div class="footer-inner">
      <div class="footer-logo">Flo<em>Web</em> · Medellín, Colombia</div>
      ${renderBadge({ text: "Shopify Partner Registrado", variant: "shopify" })}
      <p class="footer-copy">© 2026 FloWeb (floweb.com.co) — Agencia Shopify Partner Colombia.</p>
    </div>
  </div>
</footer>

</body>
</html>`;
  }
}