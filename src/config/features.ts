/**
 * Phase flags for features that are built but not launched yet.
 *
 * CUSTOMIZER_ENABLED: the "Tự thiết kế" studio (/tu-thiet-ke). While false,
 * every entry point is hidden, /tu-thiet-ke falls back to the catalog, and
 * "made just for you" calls to action go to the consultation form instead.
 */
export const CUSTOMIZER_ENABLED = false;

/** Where "custom cake" calls to action lead while the customizer is hidden. */
export const CUSTOM_CAKE_PATH = CUSTOMIZER_ENABLED ? '/tu-thiet-ke' : '/lien-he?topic=event';
