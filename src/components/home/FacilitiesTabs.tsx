import PhotoFrame from "@/components/ui/PhotoFrame";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { LocationHighlight } from "@/types/content";

interface FacilitiesTabsProps {
  highlights: LocationHighlight[];
}

// The CMS "why stay here" items as upright panels: picking one opens it wide. Radio inputs do the state, so no client JS.
export default function FacilitiesTabs({ highlights }: FacilitiesTabsProps) {
  return (
    <section className="pt-24 md:pt-36">
      <div className="mx-auto px-6 lg:px-[5vw]">
                   <div className="max-w-3xl">
            <p className="section-label text-golden-blue-alt mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-tulip-yellow" />
            EXPERIENCES
            </p>
            <ScrollReveal as="h2" className="section-title mb-20 ">
             Leisure, wellness, and everyday convenience
            </ScrollReveal>
          </div>



        <fieldset className="flex flex-col md:flex-row gap-3 md:h-[40rem]">
          <legend className="sr-only">Experiences</legend>
          {highlights.map((item, i) => (
            <label
              key={item.slug}
              className="group relative block min-w-0 overflow-hidden rounded-2xl cursor-pointer text-tulip-white h-24 has-checked:h-[30rem] md:h-auto md:has-checked:h-auto md:flex-1 md:has-checked:flex-[4] transition-all duration-700 ease-out motion-reduce:transition-none has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-golden-blue"
            >
              <input
                type="radio"
                name="venue"
                defaultChecked={i === 0}
                // a click focuses the radio and the browser scrolls to it, so it is pinned on screen; only keyboard focus puts it in the panel
                className="fixed left-0 top-1/2 m-0 opacity-0 pointer-events-none focus-visible:absolute focus-visible:inset-0 focus-visible:h-full focus-visible:w-full"
                aria-label={item.title}
                aria-describedby={`venue-${item.slug}`}
              />
              <PhotoFrame
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 768px) 60vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-golden-blue/55 group-has-checked:bg-transparent group-has-checked:bg-linear-to-t group-has-checked:from-golden-blue group-has-checked:via-golden-blue/40" />

              {/* closed door: just the name, upright on phones, running up the door on desktop */}
              <span
                aria-hidden="true"
                className="display-caps absolute inset-0 flex items-center justify-center md:items-end md:pb-10 text-3xl group-has-checked:hidden"
              >
                <span className="md:[writing-mode:vertical-rl] md:rotate-180">{item.title}</span>
              </span>

              <div
                id={`venue-${item.slug}`}
                className="absolute inset-x-0 bottom-0 p-6 md:p-10 text-center invisible opacity-0 group-has-checked:visible group-has-checked:opacity-100 transition-opacity duration-500 delay-300 motion-reduce:transition-none"
              >
                <h3 className="section-title text-[clamp(2rem,4vw,3.75rem)]! mb-3">{item.title}</h3>
                <p className="font-display italic text-xl text-tulip-yellow mb-3">{item.subtitle}</p>
                <p className="subtitle max-w-md mx-auto">{item.description}</p>
                {item.linksrc && (
                  // an outside address opens in a new tab
                  <a
                    href={item.linksrc}
                    {...(/^https?:/i.test(item.linksrc) && { target: "_blank", rel: "noopener noreferrer" })}
                    className="btn-primary-light mt-6"
                  >
                    Explore {item.title}
                  </a>
                )}
              </div>
            </label>
          ))}
        </fieldset>
      </div>
    </section>
  );
}
