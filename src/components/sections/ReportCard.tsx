import { Check } from "lucide-react";
import { order } from "@/lib/style";

const rows = [
  { label: "Obligación financiera", bad: "Mora 90+ días", good: "Al día" },
  { label: "Telecomunicaciones", bad: "Reportado", good: "Paz y salvo" },
  { label: "Crédito de consumo", bad: "Mora 60 días", good: "Normalizado" },
  { label: "Historial de pagos", bad: "Irregular", good: "Constante" },
  { label: "Acceso a crédito", bad: "Negado", good: "Disponible" },
];

/** Sample credit report: each bad status is crossed out and replaced, row by row. */
export function ReportCard() {
  return (
    <figure data-reveal className="flex h-full flex-col rounded-[20px] bg-white p-5 sm:p-8">
      <figcaption>
        <h3 className="title-md">Reporte crediticio</h3>
        <p className="mt-1 text-muted">Tu historia, paso a paso</p>
      </figcaption>
      <ul className="mt-5 flex flex-1 flex-col justify-between">
        {rows.map((r, i) => (
          <li key={r.label} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line py-3.5" style={order(i)}>
            <span className="font-bold">{r.label}</span>
            <span className="flex items-center gap-3.5">
              <span className="strike text-[0.95rem] text-red">{r.bad}</span>
              <span className="stamp inline-flex items-center gap-1.5 whitespace-nowrap font-bold">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-gold"><Check className="h-3 w-3" strokeWidth={4} aria-hidden /></span>
                {r.good}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="border-t border-line pt-4 text-sm text-muted">Ejemplo ilustrativo de la recuperación del historial crediticio.</p>
    </figure>
  );
}
