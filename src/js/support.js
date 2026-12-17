export function renderDonateSection(t, language) {
  const lang = ['en', 'hr', 'de', 'it', 'es', 'fr'].includes(language) ? language : 'en';
  return `<section class="apps-games-support" aria-labelledby="donateTitle">
    <p>${t('agDonateIntro')}</p><h3>${t('agDonateHumanTitle')}</h3><p>${t('agDonateHumanText')}</p><p>${t('agDonateImpactLine')}</p>
    <a class="donation-button" id="centralDonateLink" href="https://appsandgames.org/?lang=${lang}#donate" target="_blank" rel="noopener noreferrer">${t('agDonateOptions')} ↗</a>
    <p>${t('agDonateVoluntary')}</p><p>${t('agDonateThanks')}</p>
  </section>`;
}
