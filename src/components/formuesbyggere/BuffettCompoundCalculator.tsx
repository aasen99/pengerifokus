"use client";

import { useState } from "react";

const nok = new Intl.NumberFormat("nb-NO", { maximumFractionDigits: 0 });

export function BuffettCompoundCalculator() {
  const [amount, setAmount] = useState(10000);
  const [years, setYears] = useState(30);
  const [rate, setRate] = useState(7);
  const result = amount * Math.pow(1 + rate / 100, years);
  return (
    <section className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6" aria-labelledby="buffett-compound-title">
      <h2 id="buffett-compound-title" className="text-lg font-semibold text-stone-900">Hva betyr rentes rente over tid?</h2>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">Utforsk hvordan et engangsbeløp kan utvikle seg med en valgt årlig avkastning. Start med et nøkternt, hypotetisk scenario.</p>
      <div className="mt-5 space-y-4">
        <label className="block text-sm font-medium text-stone-700">Startbeløp (kr)
          <input type="number" min={0} max={100000000} step={1000} value={amount} onChange={e => setAmount(Math.max(0, Math.min(100000000, Number(e.target.value) || 0)))} className="mt-1 block w-full rounded-lg border border-stone-300 px-3 py-2" />
        </label>
        <label className="block text-sm font-medium text-stone-700">Tid: {years} år
          <input type="range" min={1} max={61} value={years} onChange={e => setYears(Number(e.target.value))} className="mt-2 block w-full accent-orange-600" />
        </label>
        <label className="block text-sm font-medium text-stone-700">Årlig avkastning: {rate.toLocaleString("nb-NO")} %
          <input type="range" min={-10} max={20} step={0.1} value={rate} onChange={e => setRate(Number(e.target.value))} className="mt-2 block w-full accent-orange-600" />
        </label>
      </div>
      <div className="mt-5 border-t border-stone-200 pt-4" aria-live="polite">
        <p className="text-sm text-stone-600">Beregnet sluttverdi</p>
        <p className="mt-1 break-words text-3xl font-bold tabular-nums text-stone-900">{nok.format(result)} kr</p>
        <p className="mt-1 text-sm text-stone-600">Endring: {nok.format(result - amount)} kr</p>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-stone-500">Forenklet regneeksempel med konstant avkastning, uten skatt, inflasjon eller kostnader. Historisk avkastning er ingen garanti for fremtidig avkastning.</p>
    </section>
  );
}
