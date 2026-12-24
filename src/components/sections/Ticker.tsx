const items = ["Asesoría financiera", "Mejora tu puntaje", "Habeas Data", "Negociación de cartera en mora", "Compra de cartera castigada"];

/** Slow service strip. Pure CSS transform; the copies only fill the loop. */
export function Ticker() {
  return (
    <div className="ticker flex overflow-hidden border-y border-line py-5">
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1} className="ticker-track flex shrink-0">
          {[...items, ...items].map((item, i) => (
            <li key={i} aria-hidden={i >= items.length} className="flex items-center whitespace-nowrap text-xl font-bold tracking-[-0.02em]">
              <span className="mx-7 h-2.5 w-2.5 rounded-full bg-red" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
