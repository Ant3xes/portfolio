const parisDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function ageAtBuild(birthdate: string | undefined, now = new Date()): number | undefined {
  if (!birthdate || !/^\d{4}-\d{2}-\d{2}$/.test(birthdate)) return;
  const date = new Date(birthdate);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== birthdate) return;

  const today = parisDate.format(now);
  if (birthdate > today) return;
  const years = Number(today.slice(0, 4)) - date.getUTCFullYear();
  return years - Number(today.slice(5) < birthdate.slice(5));
}
