import { education } from "@/content/site";
import { cn } from "@/lib/cn";
import { order } from "@/lib/style";

export function EducationCards({ limit }: { limit?: number }) {
  return (
    <ul className={cn("grid gap-x-9 gap-y-10 lg:grid-cols-3", limit === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
      {education.slice(0, limit).map((e, i) => (
        <li key={e.title} data-reveal="up" style={order(i % 3)} className="border-t-4 border-red pt-5">
          <p className="font-bold text-red">{e.tag}</p>
          <h3 className="title-md mt-2">{e.title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-muted">{e.text}</p>
        </li>
      ))}
    </ul>
  );
}
