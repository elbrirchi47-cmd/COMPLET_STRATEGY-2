(() => {
  'use strict';
  const cfg = window.SPIN_CONFIG || {};
  const byId = (id) => document.getElementById(id);
  const safeHttps = (value) => {
    try { const u = new URL(String(value || '').trim()); return u.protocol === 'https:' ? u.href : ''; }
    catch (_) { return ''; }
  };
  const escapeHtml = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const offers = Array.isArray(cfg.offers) ? cfg.offers.filter(o => o && typeof o === 'object').slice(0, 100) : [];
  const active = offers.filter(o => o.active === true && safeHttps(o.paymentUrl));
  const holder = byId('spin-offers');
  if (holder) {
    if (!offers.length) {
      holder.innerHTML = '<article class="sales-card empty"><h3>Catalogue à compléter</h3><p>Ajoute tes produits ou services dans <code>site-config.js</code>, renseigne les prix TTC, les conditions et un véritable lien de paiement hébergé. Aucune offre fictive n’est publiée par défaut.</p></article>';
    } else {
      holder.innerHTML = offers.map(o => {
        const link = o.active === true ? safeHttps(o.paymentUrl) : '';
        const title = escapeHtml(o.title || 'Offre sans titre');
        const category = escapeHtml(o.category || 'Offre');
        const desc = escapeHtml(o.description || 'Description à compléter.');
        const price = escapeHtml(o.priceLabel || 'Prix à définir');
        const button = link
          ? `<a class="buy" href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">Acheter via le prestataire</a>`
          : '<span class="status">En préparation — paiement non activé</span>';
        return `<article class="sales-card"><span class="status">${category}</span><h3>${title}</h3><p>${desc}</p><p><strong>${price}</strong></p>${button}</article>`;
      }).join('');
    }
  }
  const whatsapp = String(cfg.whatsappNumber || '').replace(/[^0-9]/g, '');
  const whatsappLink = byId('spin-whatsapp');
  if (whatsappLink && whatsapp.length >= 8) { whatsappLink.href = `https://wa.me/${whatsapp}`; whatsappLink.hidden = false; }
  const legal = cfg.legal || {};
  const legalReady = !!(legal.legalName && legal.legalStatus && legal.siret && legal.address && cfg.contactEmail);
  const state = byId('spin-live-state');
  if (state) {
    state.textContent = legalReady && active.length
      ? `Configuration initiale détectée : ${active.length} offre(s) avec lien de paiement. Vérifie les CGV et obligations avant ouverture publique.`
      : 'État commercial : non activé — coordonnées vendeur, documents légaux et/ou liens de paiement manquants.';
  }
  const form = byId('spin-lead-form');
  if (form) form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const fd = new FormData(form);
    const subject = `[SPIN GLOBAL] ${String(fd.get('type') || 'Demande')}`;
    const body = [
      `Nom / organisation : ${fd.get('name') || ''}`,
      `E-mail : ${fd.get('email') || ''}`,
      `Type : ${fd.get('type') || ''}`,
      `Zone : ${fd.get('zone') || ''}`,
      '', 'Description :', String(fd.get('message') || '')
    ].join('\n');
    const recipient = String(cfg.contactEmail || '').trim();
    const out = byId('spin-lead-state');
    if (recipient && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
      const mailto = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      if (out) out.textContent = 'Brouillon e-mail ouvert. Le message sera envoyé uniquement après validation dans votre application e-mail.';
    } else {
      try {
        await navigator.clipboard.writeText(subject + '\n\n' + body);
        if (out) out.textContent = 'Coordonnées de contact non configurées : le texte a été copié. Il n’a pas été transmis au site.';
      } catch (_) {
        if (out) out.textContent = 'Coordonnées non configurées. Aucun message n’a été transmis ; configure contactEmail dans site-config.js.';
      }
    }
  });
})();
