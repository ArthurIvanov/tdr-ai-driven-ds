/**
 * @tdr/foundation — zero-React theme boot for HTML install.
 * Reads JSON config and sets data-tdr-* on document.documentElement.
 *
 * Sources (first match wins):
 * 1. <script type="application/json" id="tdr-theme-config">…</script>
 * 2. <html data-tdr-theme='{"brand":"lead",…}'>
 * 3. URL query when boot runs with ?tdr-boot-query=1 (opt-in)
 */
(function tdrThemeBoot(global) {
  var ATTR = {
    colorMode: 'data-tdr-color-mode',
    brand: 'data-tdr-brand',
    radius: 'data-tdr-radius',
    spacing: 'data-tdr-spacing',
    density: 'data-tdr-density',
  };

  var DEFAULTS = {
    colorMode: 'light',
    brand: 'default',
    radius: 'default',
    spacing: 'default',
  };

  function readConfig() {
    var el = global.document.getElementById('tdr-theme-config');
    if (el && el.textContent) {
      try {
        return JSON.parse(el.textContent);
      } catch (e) {
        console.warn('[tdr-theme-boot] invalid #tdr-theme-config JSON', e);
      }
    }

    var root = global.document.documentElement;
    var raw = root.getAttribute('data-tdr-theme');
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch (e) {
        console.warn('[tdr-theme-boot] invalid data-tdr-theme JSON', e);
      }
    }

    var params = new URLSearchParams(global.location.search);
    if (params.get('tdr-boot-query') === '1') {
      return {
        colorMode: params.get('tdr-color-mode') || undefined,
        brand: params.get('tdr-brand') || undefined,
        radius: params.get('tdr-radius') || undefined,
        spacing: params.get('tdr-spacing') || undefined,
        density: params.get('tdr-density') || undefined,
      };
    }

    return {};
  }

  function applyTheme(el, config) {
    var colorMode = config.colorMode || DEFAULTS.colorMode;
    var brand = config.brand || DEFAULTS.brand;
    var radius = config.radius || DEFAULTS.radius;
    var spacing = config.spacing || DEFAULTS.spacing;
    var density = config.density;

    el.setAttribute(ATTR.colorMode, colorMode);

    if (brand !== 'default') el.setAttribute(ATTR.brand, brand);
    else el.removeAttribute(ATTR.brand);

    if (radius !== 'default') el.setAttribute(ATTR.radius, radius);
    else el.removeAttribute(ATTR.radius);

    if (spacing !== 'default') el.setAttribute(ATTR.spacing, spacing);
    else el.removeAttribute(ATTR.spacing);

    if (density) el.setAttribute(ATTR.density, density);
    else el.removeAttribute(ATTR.density);
  }

  function boot(configOverride) {
    var config = Object.assign({}, readConfig(), configOverride || {});
    applyTheme(global.document.documentElement, config);
    return config;
  }

  global.tdrThemeBoot = boot;
  if (global.document && global.document.documentElement) {
    boot();
  }
})(typeof window !== 'undefined' ? window : globalThis);
