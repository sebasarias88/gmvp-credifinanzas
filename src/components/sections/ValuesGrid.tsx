import { Award, Gauge, HeartHandshake, Lightbulb, ShieldCheck, Users } from "lucide-react";
import { about } from "@/content/site";
import { order } from "@/lib/style";

const icons = [Users, HeartHandshake, Award, Lightbulb, ShieldCheck, Gauge];

export function ValuesGrid() {
  return (
    <ul className="grid gap-x-12 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
      {about.values.map((v, i) => {
        const Icon = icons[i % icons.length];
        return (
          <li key={v.title} data-reveal="up" style={order(i % 3)}>
            <span className="grid h-14 w-14 place-items-center rounded-full bg-red text-white"><Icon className="h-6 w-6" aria-hidden /></span>
            <h3 className="title-md mt-5">{v.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
          </li>
        );
      })}
    </ul>
  );
}
