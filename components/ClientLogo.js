// Simple vector marks for the demo clients (fictional brands). Replace with your clients' SVG logos.
const T = (x, size, family, weight, ls, txt) => (
  <text x={x} y="31" fontSize={size} fontFamily={family} fontWeight={weight} letterSpacing={ls} fill="currentColor">
    {txt}
  </text>
);
const S = 'Satoshi, sans-serif';
const O = 'Outfit, sans-serif';
const J = 'NotoJP, serif';
const MARKS = {
  'Kaze Tea House': (
    <>
      <path d="M30 10a14 14 0 1 0 9 4" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      {T(52, 20, J, 500, 4, 'KAZE')}
      <text x="53" y="42" fontSize="7" fontFamily={S} fontWeight="700" letterSpacing="2.4" fill="currentColor">
        TEA HOUSE
      </text>
    </>
  ),
  'Atelier Noa': <>{T(14, 22, O, 400, -0.5, 'atelier noa')}</>,
  'KUMO Fragrance': (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="22" cy="26" r="8" />
        <circle cx="32" cy="21" r="10" />
        <circle cx="42" cy="27" r="7" />
      </g>
      {T(58, 18, S, 500, 7, 'KUMO')}
    </>
  ),
  'Ame Skincare': (
    <>
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        <path d="M20 12v10M28 18v14M36 10v8" />
      </g>
      {T(50, 26, O, 400, -1, 'ame')}
    </>
  ),
  'Mori Living': (
    <>
      <path d="M14 36 24 14l10 22zM28 36l9-16 9 16z" fill="currentColor" />
      {T(56, 20, S, 900, 1, 'MORI')}
      <text x="113" y="31" fontSize="15" fontFamily={S} fontWeight="400" fill="currentColor">
        living
      </text>
    </>
  ),
  'Tsuki Ceramics': (
    <>
      <path d="M30 10A14 14 0 1 0 30 38A10 14 0 1 1 30 10Z" fill="currentColor" />
      {T(54, 22, J, 500, 1, 'Tsuki')}
    </>
  ),
  'HOSHI Records': (
    <>
      <path
        d="M28 8v32M12 24h32M17 13l22 22M39 13 17 35"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {T(54, 21, S, 900, -0.5, 'HOSHI')}
      <text x="56" y="42" fontSize="7" fontFamily={S} fontWeight="700" letterSpacing="3" fill="currentColor">
        RECORDS
      </text>
    </>
  ),
  'Shizuku Bottles': (
    <>
      <path
        d="M28 8c7 9 11 15 11 21a11 11 0 0 1-22 0c0-6 4-12 11-21z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      {T(50, 21, O, 500, 0, 'shizuku')}
    </>
  ),
};
export default function ClientLogo({ name, className = '' }) {
  return (
    <svg className={'clogo ' + className} viewBox="0 0 160 48" role="img" aria-label={name}>
      {MARKS[name] || T(10, 18, S, 700, 0, name)}
    </svg>
  );
}
