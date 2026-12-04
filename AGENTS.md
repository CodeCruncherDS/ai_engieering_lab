# Engineering rules
Keep domain code in module/<domain>; common code must never import domains. Register domains in config/module-registry.js. Preserve curriculum and hash routes. Prefer clean concept-specific SVG animations with reduced motion and deterministic calculations. Do not mark inventory entries as completed lessons. Run npm test before merging.
