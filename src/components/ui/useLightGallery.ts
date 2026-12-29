"use client";

import { useCallback, useEffect, useRef } from "react";
import type lightGalleryType from "lightgallery";

import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";

/** Opens every <a> inside `container` in a lightbox. Call `refresh()` after the set of links changes. */
export default function useLightGallery<T extends HTMLElement>() {
  const container = useRef<T>(null);
  const lightbox = useRef<ReturnType<typeof lightGalleryType> | null>(null);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let cancelled = false;
    // loaded in the browser only: the library touches `window`
    Promise.all([
      import("lightgallery"),
      import("lightgallery/plugins/zoom"),
      import("lightgallery/plugins/thumbnail"),
    ]).then(([{ default: lightGallery }, { default: zoom }, { default: thumbnail }]) => {
      if (cancelled) return;
      lightbox.current = lightGallery(element, {
        selector: "a",
        plugins: [zoom, thumbnail],
        speed: 400,
        download: false,
      });
    });
    return () => {
      cancelled = true;
      lightbox.current?.destroy();
      lightbox.current = null;
    };
  }, []);

  const refresh = useCallback(() => lightbox.current?.refresh(), []);
  return { container, refresh };
}
