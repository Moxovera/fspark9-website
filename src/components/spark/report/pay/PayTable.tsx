import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import type { PayTableProps } from "@/types/content";

const label = "font-mono text-[11px] leading-[1.3] font-medium tracking-[0.06em] uppercase";
const cell = "block py-1 text-left align-top text-[16px] min-[761px]:table-cell min-[761px]:border-b min-[761px]:border-rule min-[761px]:py-3 min-[761px]:pr-3.5";

/**
 * 03 Üç ülke (prototip `.cmp`): 761px ve üstünde tablo, altında her satır
 * kart, sütun adı hücrenin üstünde. `display` değişince tablo anlamı
 * kaybolmasın diye roller açık yazılı.
 */
export default function PayTable({ compare, template }: PayTableProps) {
  const [country, ...rest] = compare.columns;
  return (
    <table role="table" className="block w-full border-collapse min-[761px]:table">
      <thead role="rowgroup" className="sr-only min-[761px]:not-sr-only min-[761px]:table-header-group">
        <tr role="row">
          {[country, ...rest].map((c) => (
            <th key={c} role="columnheader" scope="col" className={`${label} border-b-2 border-ink py-3 pr-3.5 text-left align-top`}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block min-[761px]:table-row-group">
        {compare.rows.map(([name, ...cells]) => (
          <tr key={name} role="row" className="block border-b border-rule py-2.5 min-[761px]:table-row min-[761px]:border-b-0">
            <th role="rowheader" scope="row" className={`${cell} font-bold min-[761px]:w-[22%]`}>
              {name}
            </th>
            {cells.map((text, i) => (
              <td key={rest[i]} role="cell" className={`${cell} ${i === 0 ? "min-[761px]:w-[36%]" : ""}`}>
                <span aria-hidden="true" className={`${label} block text-stone min-[761px]:hidden`}>
                  {rest[i]}
                </span>
                <Psd3Text text={text} template={template} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
