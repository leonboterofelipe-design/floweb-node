import { faqItems } from "../config/faqData.js";

export function renderBadge({ text, variant = "teal" }) {
  return `<span class="badge badge-${variant}">${text}</span>`;
}

export function renderButton({ text, href, variant = "teal", style = "" }) {
  if (href) {
    const isExternal = href.startsWith("http");
    const targetAttr = isExternal ? 'target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${href}" class="btn btn-${variant}" style="${style}" ${targetAttr}>${text}</a>`;
  }
  return `<button class="btn btn-${variant}" style="${style}">${text}</button>`;
}

export function renderFaqList() {
  const itemsHtml = faqItems.map((item) => `
    <div class="faq-item">
      <h3>${item.question}</h3>
      <p>${item.answer}</p>
    </div>
  `).join("");

  return `<div class="faq-grid">${itemsHtml}</div>`;
}