import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { landingPath, type Locale } from "@/content/site";
import { hasLandings } from "@/content/landings";
import { aiPitch } from "@/content/landings/data/launch-offer";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/common/reveal";

/**
 * The band under the home hero: the company slogan and the two launch/rescue entry points.
 * Shown only in the locales that have the landings it links to.
 */
export function AiPitch({ locale }: { locale: Locale }) {
  if (!hasLandings(locale)) return null;
  const copy = aiPitch[locale];

  return (
    <section className="section">
      <div className="container-page">
        <Reveal className="rounded-[2rem] bg-card px-6 py-14 sm:px-12 sm:py-20">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
            <h2 className="text-4xl leading-[1.05] text-balance sm:text-6xl">
              {copy.title}
            </h2>
            <p className="max-w-3xl text-lg leading-snug text-muted-foreground sm:text-xl">
              {copy.text}
            </p>
            <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
              <Button asChild size="lg">
                <Link href={landingPath(locale, "launch-ai-built-app")}>
                  {copy.launch}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href={landingPath(locale, "app-crashes-under-traffic")}>
                  {copy.rescue}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
