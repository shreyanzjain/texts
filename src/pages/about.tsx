import { Markdown } from "@/components/markdown";
import { Separator } from "@/components/ui/separator";
import { loadAbout } from "@/lib/content";

export function AboutPage() {
  const content = loadAbout();

  return (
    <div className="mx-auto max-w-3xl">
      <Markdown content={`# ${content.claim}\n\n${content.description}`} />

      <Separator className="my-8" />
    </div>
  );
}
