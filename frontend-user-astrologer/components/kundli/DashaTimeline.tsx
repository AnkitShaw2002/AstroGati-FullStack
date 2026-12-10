"use client";

import { Fragment, useState } from "react";
import { useDispatch } from "react-redux";
import { ChevronDown, ChevronRight, LoaderCircle } from "lucide-react";
import type { AppDispatch } from "@/features/redux-toolkit/store/store";
import { fetchAntardasha, fetchPratyantardasha } from "@/features/redux-toolkit/slice/dasha.slice";

type Row = Record<string, unknown>;
type Period = { planet?: string; durationYears?: number; startDate?: string; endDate?: string };

function isRecord(value: unknown): value is Row {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getRows(value: unknown, field: string): Row[] {
  const root = isRecord(value) && "data" in value ? value.data : value;
  if (Array.isArray(root)) return root.filter(isRecord);
  if (!isRecord(root)) return [];
  return Array.isArray(root[field]) ? (root[field] as unknown[]).filter(isRecord) : [];
}

function getText(value: unknown): string {
  if (typeof value === "string" || typeof value === "number") return String(value);
  return "";
}

function formatDate(value: unknown): string {
  if (typeof value !== "string" && !(value instanceof Date)) return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function DashaTimeline({ mahadashas }: { mahadashas: Period[] }) {
  const dispatch = useDispatch<AppDispatch>();
  const [openMahadasha, setOpenMahadasha] = useState<string | null>(null);
  const [openAntardasha, setOpenAntardasha] = useState<string | null>(null);
  const [antardashas, setAntardashas] = useState<Record<string, Row[]>>({});
  const [pratyantardashas, setPratyantardashas] = useState<Record<string, Row[]>>({});
  const [loadingMaha, setLoadingMaha] = useState<string | null>(null);
  const [loadingAntar, setLoadingAntar] = useState<string | null>(null);
  const [detailError, setDetailError] = useState<string | null>(null);

  const toggleMahadasha = async (planet: string) => {
    if (openMahadasha === planet) {
      setOpenMahadasha(null);
      setOpenAntardasha(null);
      return;
    }
    setOpenMahadasha(planet);
    setOpenAntardasha(null);
    setDetailError(null);
    if (antardashas[planet]) return;
    setLoadingMaha(planet);
    try {
      const response = await dispatch(fetchAntardasha({ mahadasha: planet })).unwrap();
      setAntardashas((current) => ({ ...current, [planet]: getRows(response, "antardasha") }));
    } catch (error) {
      setDetailError(
        error instanceof Error ? error.message : `Could not load ${planet} Antardasha periods.`,
      );
    } finally {
      setLoadingMaha(null);
    }
  };

  const toggleAntardasha = async (mahaPlanet: string, antarPlanet: string) => {
    const key = `${mahaPlanet}:${antarPlanet}`;
    if (openAntardasha === key) {
      setOpenAntardasha(null);
      return;
    }
    setOpenMahadasha(mahaPlanet);
    setOpenAntardasha(key);
    setDetailError(null);
    if (pratyantardashas[key]) return;
    setLoadingAntar(key);
    try {
      const response = await dispatch(
        fetchPratyantardasha({ mahadasha: mahaPlanet, antardasha: antarPlanet }),
      ).unwrap();
      setPratyantardashas((current) => ({
        ...current,
        [key]: getRows(response, "pratyantardasha"),
      }));
    } catch (error) {
      setDetailError(
        error instanceof Error
          ? error.message
          : `Could not load ${antarPlanet} Pratyantardasha periods.`,
      );
    } finally {
      setLoadingAntar(null);
    }
  };

  return (
    <section className="rounded-[1.65rem] border border-[var(--site-border)] bg-[var(--site-surface)] p-5 shadow-[0_18px_60px_-38px_rgba(60,38,8,.32)] sm:p-7">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[.68rem] font-bold uppercase tracking-[.2em] text-[var(--site-accent)]">
            Planetary periods
          </p>
          <h2 className="text-xl font-semibold tracking-[-.03em] text-[var(--site-text)] sm:text-2xl">
            Mahadasha timeline
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--site-muted)]">
            Open a Mahadasha to see its Antardasha periods, then open an Antardasha for its
            Pratyantardasha timeline.
          </p>
        </div>
      </div>
      {detailError && (
        <p
          role="status"
          className="mb-4 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
        >
          {detailError}
        </p>
      )}
      {mahadashas.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--site-border)] px-4 py-8 text-center text-sm text-[var(--site-muted)]">
          No Mahadasha periods were returned.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[var(--site-border)]">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-[color-mix(in_srgb,var(--site-accent)_8%,var(--site-surface))] text-xs uppercase tracking-wider text-[var(--site-muted)]">
              <tr>
                <th className="px-4 py-3">Planet</th>
                <th className="px-4 py-3">Start</th>
                <th className="px-4 py-3">End</th>
                <th className="px-4 py-3">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--site-border)]">
              {mahadashas.map((maha, index) => {
                const planet = maha.planet || `Period ${index + 1}`;
                const isOpen = openMahadasha === planet;
                const childRows = antardashas[planet] ?? [];
                return (
                  <Fragment key={`mahadasha-group-${planet}`}>
                    <tr
                      key={`maha-${planet}`}
                      className="transition-colors hover:bg-[color-mix(in_srgb,var(--site-accent)_5%,var(--site-surface))]"
                    >
                      <td className="px-4 py-3 font-semibold text-[var(--site-text)]">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => void toggleMahadasha(planet)}
                          className="inline-flex items-center gap-2 text-left"
                        >
                          {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />} {planet}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-[var(--site-muted)]">
                        {formatDate(maha.startDate)}
                      </td>
                      <td className="px-4 py-3 text-[var(--site-muted)]">
                        {formatDate(maha.endDate)}
                      </td>
                      <td className="px-4 py-3 text-[var(--site-muted)]">
                        {maha.durationYears == null ? "—" : `${maha.durationYears} yrs`}
                      </td>
                    </tr>
                    {isOpen && (
                      <tr key={`antar-wrap-${planet}`}>
                        <td
                          colSpan={4}
                          className="bg-[var(--site-bg)]/55 px-4 py-4 sm:px-7"
                        >
                          {loadingMaha === planet ? (
                            <p className="flex items-center gap-2 py-3 text-sm text-[var(--site-muted)]">
                              <LoaderCircle
                                size={16}
                                className="animate-spin"
                              />
                              Loading Antardasha periods…
                            </p>
                          ) : childRows.length === 0 ? (
                            <p className="py-3 text-sm text-[var(--site-muted)]">
                              No Antardasha periods available for this Mahadasha.
                            </p>
                          ) : (
                            <div className="space-y-2">
                              {childRows.map((antar, antarIndex) => {
                                const antarPlanet =
                                  getText(antar.planet) || `Antardasha ${antarIndex + 1}`;
                                const key = `${planet}:${antarPlanet}`;
                                const antarOpen = openAntardasha === key;
                                const pratyRows = pratyantardashas[key] ?? [];
                                return (
                                  <div
                                    key={key}
                                    className="overflow-hidden rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)]"
                                  >
                                    <button
                                      type="button"
                                      aria-expanded={antarOpen}
                                      onClick={() => void toggleAntardasha(planet, antarPlanet)}
                                      className="grid w-full grid-cols-[minmax(130px,1fr)_minmax(120px,.75fr)_minmax(120px,.75fr)_auto] items-center gap-3 px-3 py-3 text-left text-sm hover:bg-[color-mix(in_srgb,var(--site-accent)_5%,var(--site-surface))] sm:px-4"
                                    >
                                      <span className="inline-flex items-center gap-2 font-medium text-[var(--site-text)]">
                                        {antarOpen ? (
                                          <ChevronDown size={15} />
                                        ) : (
                                          <ChevronRight size={15} />
                                        )}{" "}
                                        {antarPlanet}
                                      </span>
                                      <span className="text-xs text-[var(--site-muted)]">
                                        {formatDate(antar.startDate)}
                                      </span>
                                      <span className="text-xs text-[var(--site-muted)]">
                                        {formatDate(antar.endDate)}
                                      </span>
                                      <span className="text-[.65rem] uppercase tracking-wider text-[var(--site-accent)]">
                                        Antardasha
                                      </span>
                                    </button>
                                    {antarOpen && (
                                      <div className="border-t border-[var(--site-border)] bg-[var(--site-bg)]/45 px-3 py-3 sm:px-5">
                                        {loadingAntar === key ? (
                                          <p className="flex items-center gap-2 py-2 text-sm text-[var(--site-muted)]">
                                            <LoaderCircle
                                              size={15}
                                              className="animate-spin"
                                            />
                                            Loading Pratyantardasha periods…
                                          </p>
                                        ) : pratyRows.length === 0 ? (
                                          <p className="py-2 text-sm text-[var(--site-muted)]">
                                            No Pratyantardasha periods available for this
                                            Antardasha.
                                          </p>
                                        ) : (
                                          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                                            {pratyRows.map((period, periodIndex) => (
                                              <article
                                                key={`${getText(period.planet)}-${periodIndex}`}
                                                className="rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] p-3"
                                              >
                                                <p className="font-semibold text-[var(--site-text)]">
                                                  {getText(period.planet) ||
                                                    `Period ${periodIndex + 1}`}
                                                </p>
                                                <p className="mt-1 text-xs text-[var(--site-muted)]">
                                                  {formatDate(period.startDate)} –{" "}
                                                  {formatDate(period.endDate)}
                                                </p>
                                              </article>
                                            ))}
                                          </div>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
