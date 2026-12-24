"use client";

import { useState } from "react";
import { PRODUCTS, ROWS } from "@/lib/compare";
import type { Copy, Lang } from "@/lib/i18n";

/** Use the same verdicts and qualifications as the full five-column comparison. */
export function ComparePreview({ t, lang }: { t: Copy["compare"]; lang: Lang }) {
  const [other, setOther] = useState(1);
  return (
    <div className="mt-7">
      <label className="flex flex-wrap items-center gap-3 text-sm text-muted sm:text-base">
        {t.versus}
        <select
          value={other}
          onChange={(event) => setOther(Number(event.target.value))}
          className="rounded-md border border-white/20 bg-surface px-3 py-2 text-ink"
        >
          {PRODUCTS.slice(1).map((product, i) => <option key={product} value={i + 1}>{product}</option>)}
        </select>
      </label>
      <table className="mt-6 w-full table-fixed text-left text-[13px] leading-5 sm:text-base">
        <thead>
          <tr>
            <th className="w-[40%] pb-3 font-normal text-muted">{t.feature}</th>
            <th className="pb-3 text-center font-medium text-phosphor">norte</th>
            <th className="pb-3 text-center font-medium [overflow-wrap:anywhere]">{PRODUCTS[other]}</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.filter((row) => row.preview).map((row) => (
            <tr key={row.label.en} className="border-t border-line">
              <th scope="row" className="py-3 pr-2 font-normal">{row.label[lang]}</th>
              {[0, other].map((index) => (
                <td key={index} className="px-1 py-3 text-center first-of-type:bg-phosphor/[0.04]">
                  {t.legend[row.cells[index]]}
                  {row.notes?.[index] && <span className="mt-1 block text-xs text-muted">{row.notes[index]?.[lang]}</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
