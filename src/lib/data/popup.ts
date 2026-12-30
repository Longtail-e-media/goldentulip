// CMS endpoint: `popup` - the homepage promo popup (images or videos).
import { fetchAPI } from "@/lib/api";
import { PopupSlide } from "@/types/content";
import { Raw, str, imageUrl, groupItems } from "./helpers";

/** `linktype` "1" = external URL, otherwise a page of this site. */
function popupHref(link: string, linktype: string): string | undefined {
  if (!link) return undefined;
  if (linktype === "1") return /^https?:\/\//i.test(link) ? link : undefined;
  return `/${link.replace(/^\/+/, "")}`;
}

export async function getPopupSlides(): Promise<PopupSlide[]> {
  const groups = await fetchAPI<Raw[]>("popup");
  if (!Array.isArray(groups)) return [];

  return groups.flatMap((group) =>
    groupItems([group]).flatMap((item): PopupSlide[] => {
      const type = group.type === "video" ? "video" : "image";
      const src = type === "video" ? str(item.src) : imageUrl((item.imglink as unknown[] | undefined)?.[0]);
      if (!src) return [];
      const orientation = str(item.orientation || group.orientation);
      return [{ type, src, orientation, title: str(item.title), href: popupHref(str(item.link), str(item.link_type)) }];
    })
  );
}
