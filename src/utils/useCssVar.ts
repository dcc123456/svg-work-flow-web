import { useEffect, useState } from "react";

/**
 * Reads a CSS custom property from :root and tracks changes.
 *
 * SMIL `<animate values="...">` doesn't go through the CSS cascade,
 * so `var()` references inside `values` are never resolved. This hook
 * resolves the variable in JS so the value can be interpolated into
 * SMIL animation strings.
 */
export default function useCssVar(varName: string, fallback = ""): string {
  const [value, setValue] = useState(fallback);

  useEffect(() => {
    const root = document.documentElement;

    const update = () => {
      const v = getComputedStyle(root)
        .getPropertyValue(varName)
        .trim();
      if (v) setValue(v);
    };

    update();

    const observer = new MutationObserver(update);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

    return () => observer.disconnect();
  }, [varName]);

  return value;
}
