"use client";

import { useMemo, useState } from "react";
import { calculateAge } from "@/lib/tools/calculators";

export function AgeCalculatorTool() {
  const [birthDate, setBirthDate] = useState("1998-06-15");
  const [asOfDate, setAsOfDate] = useState("2026-12-18");

  const { result, error } = useMemo(
    () => calculateAge(birthDate, asOfDate),
    [birthDate, asOfDate]
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="dob"
            className="text-xs font-semibold text-slate-700"
          >
            Date of Birth
          </label>
          <input
            id="dob"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="as-of"
            className="text-xs font-semibold text-slate-700"
          >
            Age at Date
          </label>
          <input
            id="as-of"
            type="date"
            value={asOfDate}
            onChange={(e) => setAsOfDate(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      {error ? (
        <p className="rounded-lg bg-rose-50 p-3 text-xs font-medium text-rose-700">
          {error}
        </p>
      ) : result ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-center sm:col-span-3">
            <p className="text-2xl font-bold text-indigo-900">
              {result.years} years, {result.months} months, {result.days} days
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <p className="text-xl font-bold text-slate-900">
              {result.totalDays.toLocaleString()}
            </p>
            <p className="text-xs text-slate-500">Total Days</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <p className="text-xl font-bold text-slate-900">
              {result.totalWeeks.toLocaleString()}
            </p>
            <p className="text-xs text-slate-500">Total Weeks</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <p className="text-xl font-bold text-slate-900">
              {result.daysUntilNextBirthday}
            </p>
            <p className="text-xs text-slate-500">Days Until Next Birthday</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
