const ECOS_BASE_URL = 'https://ecos.bok.or.kr/api';

interface EcosRow {
  TIME: string;
  DATA_VALUE: string;
  [key: string]: string;
}

export async function fetchEcosStatSearch(params: {
  statCode: string;
  cycle: 'D' | 'M' | 'Q' | 'A';
  startTime: string;
  endTime: string;
  itemCode1?: string;
}): Promise<EcosRow[]> {
  const apiKey = process.env.ECOS_API_KEY;
  if (!apiKey) throw new Error('ECOS_API_KEY is not configured');

  const { statCode, cycle, startTime, endTime, itemCode1 = '' } = params;
  const url = `${ECOS_BASE_URL}/StatisticSearch/${apiKey}/json/kr/1/1000/${statCode}/${cycle}/${startTime}/${endTime}/${itemCode1}`;

  const res = await fetch(url, { next: { revalidate: 0 } });
  if (!res.ok) throw new Error(`ECOS API error: ${res.status}`);

  const json = await res.json();
  const rows: EcosRow[] | undefined = json?.StatisticSearch?.row;
  if (!rows) return [];
  return rows;
}
