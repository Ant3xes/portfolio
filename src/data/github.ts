export interface Day { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }
export interface Contributions { total: number; days: Day[]; source: 'graphql' | 'public-api'; fetchedAt: string }

const LOGIN = 'Ant3xes';
const LEVELS = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 } as const;

async function viaGraphql(token: string): Promise<Contributions> {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'portfolio-build' },
    body: JSON.stringify({
      query: `query($l:String!){user(login:$l){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`,
      variables: { l: LOGIN },
    }),
  });
  if (!res.ok) throw new Error(`GraphQL ${res.status}`);
  const json = await res.json();
  const cal = json.data.user.contributionsCollection.contributionCalendar;
  const days: Day[] = cal.weeks.flatMap((w: any) =>
    w.contributionDays.map((d: any) => ({ date: d.date, count: d.contributionCount, level: LEVELS[d.contributionLevel as keyof typeof LEVELS] ?? 0 })),
  );
  return { total: cal.totalContributions, days, source: 'graphql', fetchedAt: new Date().toISOString().slice(0, 10) };
}

async function viaPublicApi(): Promise<Contributions> {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${LOGIN}?y=last`);
  if (!res.ok) throw new Error(`public API ${res.status}`);
  const json = await res.json();
  return { total: json.total.lastYear, days: json.contributions, source: 'public-api', fetchedAt: new Date().toISOString().slice(0, 10) };
}

/** Calendrier de contributions, relevé au build. Jeton GITHUB_TOKEN (variable d'env, jamais commité) → GraphQL ;
 *  sinon API publique (contributions publiques selon réglages) ; sinon null et la section affiche un repli. */
export async function getContributions(): Promise<Contributions | null> {
  const token = process.env.GITHUB_TOKEN;
  try {
    if (token) return await viaGraphql(token);
  } catch (e) {
    console.warn('[github] GraphQL indisponible :', (e as Error).message);
  }
  try {
    return await viaPublicApi();
  } catch (e) {
    console.warn('[github] API publique indisponible :', (e as Error).message);
    return null;
  }
}
