import { useEffect, useMemo, useState } from 'react';

const fmtDate = (iso) => `${iso.slice(8, 10)}.${iso.slice(5, 7)}.${iso.slice(0, 4)}`;

export default function App() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState(null);
  const [active, setActive] = useState(null);

  // AJAX-подгрузка JSON (BASE_URL учитывает подпапку GitHub Pages)
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}tv.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => setEvents([].concat(data.TVGrid.Event)))
      .catch((e) => setError(e.message));
  }, []);

  // группировка по уникальным датам
  const days = useMemo(() => {
    if (!events) return [];
    const map = new Map();
    for (const e of events) {
      const d = e.Date.trim();
      if (!map.has(d)) map.set(d, []);
      map.get(d).push(e);
    }
    return [...map.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, items]) => [
        date,
        [...items].sort((a, b) => a.Start.trim().localeCompare(b.Start.trim())),
      ]);
  }, [events]);

  let status = 'Наведите курсор на дату, чтобы увидеть передачи.';
  if (error) status = `Не удалось загрузить данные: ${error}`;
  else if (!events) status = 'Загрузка…';

  return (
    <>
      <div className="bar">ТЕЛЕПРОГРАММА</div>
      <p className="hint">{status}</p>
      <main className="guide">
        <ul className="days">
          {days.map(([date, items]) => (
            <li
              key={date}
              className={`day${active === date ? ' is-active' : ''}`}
              onMouseEnter={() => setActive(date)}
            >
              <span
                className="date"
                tabIndex={0}
                onFocus={() => setActive(date)}
                onClick={() => setActive(date)}
              >
                {fmtDate(date)}
              </span>
              <ul className="programs">
                {items.map((e, i) => (
                  <li key={i}>
                    <time>{e.Start.trim().slice(0, 5)}</time>
                    <span className="title" title={(e.Info || '').trim()}>
                      {e.Title.trim()}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
