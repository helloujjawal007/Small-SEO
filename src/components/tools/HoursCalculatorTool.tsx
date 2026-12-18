"use client";

import { useMemo, useState } from "react";
import { calculateWorkHours } from "@/lib/tools/calculators";

export function HoursCalculatorTool() {
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:30");
  const [breakMinutes, setBreakMinutes] = useState(30);

  const { result, error } = useMemo(
    () => calculateWorkHours(startTime, endTime, breakMinutes),
    [startTime, endTime, breakMinutes]
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="start-time"
            className="text-xs font-semibold text-slate-700"
          >
            Start Time
          </label>
          <input
            id="start-time"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="end-time"
            className="text-xs font-semibold text-slate-700"
          >
            End Time
          </label>
          <input
            id="end-time"
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="break-mins"
            className="text-xs font-semibold text-slate-700"
          >
            Unpaid Break (minutes)
          </label>
          <input
            id="break-mins"
            type="number"
            min={0}
            value={breakMinutes}
            onChange={(e) => setBreakMinutes(Number(e.target.value) || 0)}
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
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-center">
            <p className="text-2xl font-bold text-indigo-900">
              {result.hours}h {result.minutes}m
            </p>
            <p className="text-xs text-indigo-700">Net Duration</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <p className="text-2xl font-bold text-slate-900">
              {result.decimalHours} hrs
            </p>
            <p className="text-xs text-slate-500">Decimal Hours</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <p className="text-2xl font-bold text-slate-900">
              {result.totalMinutes} min
            </p>
            <p className="text-xs text-slate-500">
              {result.crossedMidnight ? "Overnight shift" : "Same-day shift"}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
