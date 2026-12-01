import { kindLabel, type Stop } from "@/data/stops";

export default function StopDetail({ stop }: { stop: Stop }) {
  return (
    <div className="detail">
      <div className={`badge ${stop.kind}`}>{kindLabel[stop.kind]}</div>
      <h3>{stop.title}</h3>
      <p className="detail-role">
        {stop.role}
        {stop.when ? <span> · {stop.when}</span> : null}
        {stop.where ? <span> · {stop.where}</span> : null}
      </p>
      <p className="detail-summary">{stop.summary}</p>
      {stop.bullets && stop.bullets.length > 0 && (
        <ul>
          {stop.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
      {stop.tags && stop.tags.length > 0 && (
        <div className="tags">
          {stop.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      )}
      {stop.links && stop.links.length > 0 && (
        <div className="links">
          {stop.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
              {l.label} ↗
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
