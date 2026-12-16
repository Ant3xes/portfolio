import { useEffect, useState } from 'react';

const fmt = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hour12: false,
});

export default function ParisClock() {
  const [now, setNow] = useState(() => fmt.format(new Date()));
  useEffect(() => {
    // Réaligne l'intervalle sur la minute suivante : une mise à jour par minute suffit.
    let id: ReturnType<typeof setInterval>;
    const schedule = () => {
      const delay = 60_000 - (Date.now() % 60_000) + 250;
      id = setInterval(() => {
        setNow(fmt.format(new Date()));
        clearInterval(id);
        schedule();
      }, delay);
    };
    schedule();
    return () => clearInterval(id);
  }, []);
  return <time className="mono tabular-nums" suppressHydrationWarning>{now}</time>;
}
