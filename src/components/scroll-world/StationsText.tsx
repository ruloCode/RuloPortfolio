import type { StationConfig } from "@/lib/scroll-world/sections";

/**
 * Los mismos textos de las estaciones, en el HTML que entrega el servidor: el
 * motor los pinta con JavaScript, y sin él la portada llegaba sin <h1> ni una
 * línea de contenido. Al montar el motor este bloque se oculta (scroll-world.css),
 * así nadie los encuentra dos veces; sin JavaScript, es la página.
 */
export function StationsText({ stations }: { stations: StationConfig[] }) {
  return (
    <div className="sw-text">
      {stations.map((s, i) => {
        const Title = i === 0 ? "h1" : "h2";
        const doors = s.cta ? [s.cta.primary, s.cta.secondary].filter((d) => !!d) : [];
        return (
          <article key={s.id}>
            <p>{s.eyebrow}</p>
            <Title>{s.title}</Title>
            <p>{s.body}</p>
            {s.tags.length > 0 && (
              <ul>
                {s.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
            {s.by && <p>{s.by.text}</p>}
            {doors.map((d) => (
              <a key={d.href} href={d.href}>
                {d.label}
              </a>
            ))}
            {s.cta?.note && <p>{s.cta.note}</p>}
          </article>
        );
      })}
    </div>
  );
}
