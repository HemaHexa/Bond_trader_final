const loadedScripts = new Map();

export function loadClassicScript(src) {
  if (loadedScripts.has(src)) return loadedScripts.get(src);
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Unable to load ${src}`));
    document.body.appendChild(script);
  });
  loadedScripts.set(src, promise);
  return promise;
}

export async function initializeCalculator(engine) {
  await loadClassicScript('/assets/legacy/api.js');
  const wasLoaded = loadedScripts.has(`/assets/legacy/${engine}.js`);
  await loadClassicScript(`/assets/legacy/${engine}.js`);

  // The original scripts initialize themselves on first load. When navigating
  // back to a page, reconnect their UI to the newly mounted React markup.
  if (wasLoaded) {
    const config = {
      cashflow: { render: 'renderCfFormulaUI', eligibility: 'cfEligibility', init: 'applyCfDealDefaults' },
      waterfall: { render: 'renderWfFormulaUI', eligibility: 'wfEligibility', init: 'applyWfDealDefaults' },
      prepayment: { render: 'renderPpFormulaUI', eligibility: 'ppEligibility', init: 'applyPpDealDefaults' },
    }[engine];
    window[config.render]?.();
    window.setFormulaEligibility?.(window[config.eligibility]);
    window.initDealSelectors?.({ onContextChange: window[config.init] });
  }
}
