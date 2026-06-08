const KOSIS_BASE_URL = 'https://kosis.kr/openapi/Param/statisticsParameterData.do';

interface KosisRow {
  PRD_DE: string;
  DT: string;
  [key: string]: string;
}

export async function fetchKosisData(params: {
  orgId: string;
  tblId: string;
  itmId: string;
  objL1?: string;
  prdSe: 'M' | 'Q' | 'Y';
  startPrdDe: string;
  endPrdDe: string;
}): Promise<KosisRow[]> {
  const apiKey = process.env.KOSIS_API_KEY;
  if (!apiKey) throw new Error('KOSIS_API_KEY is not configured');

  const search = new URLSearchParams({
    method: 'getList',
    apiKey,
    itmId: params.itmId,
    objL1: params.objL1 ?? '',
    orgId: params.orgId,
    tblId: params.tblId,
    prdSe: params.prdSe,
    startPrdDe: params.startPrdDe,
    endPrdDe: params.endPrdDe,
    format: 'json',
    jsonVD: 'Y',
  });

  const res = await fetch(`${KOSIS_BASE_URL}?${search.toString()}`, { next: { revalidate: 0 } });
  if (!res.ok) throw new Error(`KOSIS API error: ${res.status}`);

  const json = await res.json();
  return Array.isArray(json) ? json : [];
}
