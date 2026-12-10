"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import DashaTimeline from "@/components/kundli/DashaTimeline";
import { getCookie } from "cookies-next";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Compass,
  MapPin,
  Moon,
  Orbit,
  Sparkles,
  Sun,
  UserRound,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/features/redux-toolkit/store/store";
import { fetchBirthDetails } from "@/features/redux-toolkit/slice/astrology.slice";
import { openAuthModal } from "@/features/redux-toolkit/slice/authSlice";
import { fetchDashaSummary, resetDashaState } from "@/features/redux-toolkit/slice/dasha.slice";
import {
  fetchChart,
  fetchKundli,
  resetKundliState,
} from "@/features/redux-toolkit/slice/kundli.slice";
import { syncGuestKundaliToAccount } from "@/features/catalog/api/guestKundaliSync";

type RecordValue = Record<string, unknown>;
type Planet = {
  planet: string;
  rashi: string;
  degree: number | string | null;
  nakshatra: string | null;
  nakshatraPada: number | string | null;
  retrograde: boolean;
};
type House = { house: number; sign: string };
type Period = {
  planet?: string;
  lord?: string;
  name?: string;
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
  current?: boolean;
};
type GuestDetails = {
  name: string;
  gender: string;
  dateOfBirth: string;
  timeOfBirth: string;
  birthPlace: string;
  payload?: unknown;
  isGuest?: boolean;
};
type Section = "overview" | "planets" | "dasha" | "insights" | "birth";

const SIGN_ORDER = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
];
const SECTION_LINKS: { id: Section; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "planets", label: "Planet positions" },
  { id: "dasha", label: "Dasha" },
  { id: "insights", label: "Chart insights" },
  { id: "birth", label: "Birth details" },
];

function isRecord(value: unknown): value is RecordValue {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function asRecord(value: unknown): RecordValue {
  return isRecord(value) ? value : {};
}
function label(value: unknown): string {
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (isRecord(value))
    return label(
      value.name ?? value.title ?? value.planet ?? value.lord ?? value.sign ?? value.value,
    );
  return "";
}
function listAt<T>(value: unknown, key: string): T[] {
  if (Array.isArray(value)) return value as T[];
  const source = asRecord(value);
  const list = source[key];
  return Array.isArray(list) ? (list as T[]) : [];
}
function formatDate(value: unknown): string {
  if (!value || typeof value !== "string") return "—";
  const date = new Date(`${value.slice(0, 10)}T12:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(
        date,
      );
}
function formatDegree(value: unknown): string {
  if (typeof value === "number" && Number.isFinite(value)) return `${value.toFixed(2)}°`;
  return typeof value === "string" && value.trim() ? value : "—";
}
function formatTime(value: unknown): string {
  if (typeof value !== "string" || !value) return "—";
  const match = value.match(/^(\d{1,2}):(\d{2})/);
  if (!match) return value;
  const hour = Number(match[1]);
  return `${String(hour % 12 || 12).padStart(2, "0")}:${match[2]} ${hour >= 12 ? "PM" : "AM"}`;
}
function toHouseNumber(sign: string, houses: House[]): number | null {
  const house = houses.find((item) => item.sign?.toLowerCase() === sign?.toLowerCase());
  return house?.house ?? null;
}
function currentPeriod(value: unknown): string {
  const raw = label(value);
  return raw || "Not provided";
}

function Panel({
  title,
  eyebrow,
  children,
  className = "",
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-[1.65rem] border border-[var(--site-border)] bg-[var(--site-surface)] p-5 shadow-[0_18px_60px_-38px_rgba(60,38,8,.32)] sm:p-7 ${className}`}
    >
      {eyebrow && (
        <p className="mb-2 text-[.68rem] font-bold uppercase tracking-[.2em] text-[var(--site-accent)]">
          {eyebrow}
        </p>
      )}
      <h2 className="mb-5 text-xl font-semibold tracking-[-.03em] text-[var(--site-text)] sm:text-2xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function SummaryTile({
  icon: Icon,
  label: title,
  value,
  note,
}: {
  icon: typeof Sun;
  label: string;
  value: string;
  note: string;
}) {
  return (
    <article className="group rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] p-4 transition-transform hover:-translate-y-1 sm:p-5">
      <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--site-accent)_13%,transparent)] text-[var(--site-accent)]">
        <Icon size={19} />
      </span>
      <p className="text-xs font-semibold uppercase tracking-[.14em] text-[var(--site-muted)]">
        {title}
      </p>
      <p className="mt-1 text-xl font-semibold text-[var(--site-text)]">{value || "—"}</p>
      <p className="mt-1 text-xs text-[var(--site-muted)]">{note}</p>
    </article>
  );
}

function LagnaChart({
  lagna,
  houses,
  planets,
}: {
  lagna: string;
  houses: House[];
  planets: Planet[];
}) {
  const slots = [
    { house: 1, x: 180, y: 83 },
    { house: 2, x: 92, y: 51 },
    { house: 3, x: 50, y: 100 },
    { house: 4, x: 86, y: 180 },
    { house: 5, x: 50, y: 260 },
    { house: 6, x: 92, y: 311 },
    { house: 7, x: 180, y: 277 },
    { house: 8, x: 268, y: 311 },
    { house: 9, x: 310, y: 260 },
    { house: 10, x: 274, y: 180 },
    { house: 11, x: 310, y: 100 },
    { house: 12, x: 268, y: 51 },
  ];
  const houseMap = new Map(houses.map((house) => [house.house, house]));
  const signs = new Map(SIGN_ORDER.map((sign, index) => [sign, String(index + 1)]));
  const planetsByHouse = useMemo(() => {
    const map = new Map<number, string[]>();
    for (let number = 1; number <= 12; number++) map.set(number, []);
    if (lagna) map.get(1)?.push("Asc");
    planets.forEach((planet) => {
      const house = toHouseNumber(planet.rashi, houses);
      if (house) map.get(house)?.push(planet.planet.slice(0, 2));
    });
    return map;
  }, [houses, lagna, planets]);

  return (
    <div className="mx-auto w-full max-w-[430px] rounded-2xl bg-[radial-gradient(circle_at_50%_40%,color-mix(in_srgb,var(--site-accent)_11%,var(--site-surface)),var(--site-surface)_70%)] p-2 sm:p-4">
      <svg
        viewBox="0 0 360 360"
        role="img"
        aria-label="North Indian Lagna chart"
        className="h-auto w-full"
      >
        <rect
          x="5"
          y="5"
          width="350"
          height="350"
          rx="6"
          fill="none"
          stroke="currentColor"
          strokeOpacity=".28"
          strokeWidth="1.5"
        />
        <polygon
          points="180,5 355,180 180,355 5,180"
          fill="none"
          stroke="currentColor"
          strokeOpacity=".32"
          strokeWidth="1.5"
        />
        <line
          x1="5"
          y1="5"
          x2="355"
          y2="355"
          stroke="currentColor"
          strokeOpacity=".24"
        />
        <line
          x1="355"
          y1="5"
          x2="5"
          y2="355"
          stroke="currentColor"
          strokeOpacity=".24"
        />
        {slots.map((slot) => {
          const house = houseMap.get(slot.house);
          const names = planetsByHouse.get(slot.house) ?? [];
          return (
            <g
              key={slot.house}
              fill="currentColor"
            >
              <text
                x={slot.x}
                y={slot.y - 17}
                textAnchor="middle"
                fontSize="9"
                opacity=".48"
              >
                {house?.sign
                  ? `${signs.get(house.sign) ?? ""} · ${house.sign}`
                  : `House ${slot.house}`}
              </text>
              <text
                x={slot.x}
                y={slot.y + 3}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="var(--site-accent)"
              >
                {names.join(" · ") || "—"}
              </text>
            </g>
          );
        })}
        <text
          x="180"
          y="185"
          textAnchor="middle"
          fontSize="10"
          letterSpacing="2"
          fill="var(--site-accent)"
        >
          LAGNA
        </text>
      </svg>
    </div>
  );
}

function PlanetTable({ planets }: { planets: Planet[] }) {
  if (!planets.length)
    return <EmptyNote>No planetary position data was returned for this chart.</EmptyNote>;
  return (
    <div className="overflow-x-auto rounded-2xl border border-[var(--site-border)]">
      <table className="w-full min-w-[650px] text-left text-sm">
        <thead className="bg-[color-mix(in_srgb,var(--site-accent)_8%,var(--site-surface))] text-[.68rem] uppercase tracking-[.14em] text-[var(--site-muted)]">
          <tr>
            {["Planet", "Sign", "Degree", "Nakshatra", "Pada", "Motion"].map((heading) => (
              <th
                key={heading}
                className="px-4 py-3 font-semibold"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--site-border)]">
          {planets.map((planet) => (
            <tr
              key={planet.planet}
              className="transition-colors hover:bg-[color-mix(in_srgb,var(--site-accent)_5%,var(--site-surface))]"
            >
              <td className="px-4 py-4 font-semibold text-[var(--site-text)]">
                <span className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--site-accent)_12%,transparent)] text-xs text-[var(--site-accent)]">
                  {planet.planet.slice(0, 2)}
                </span>
                {planet.planet}
              </td>
              <td className="px-4 py-4 text-[var(--site-text)]">{planet.rashi || "—"}</td>
              <td className="px-4 py-4 text-[var(--site-muted)]">{formatDegree(planet.degree)}</td>
              <td className="px-4 py-4 text-[var(--site-muted)]">{planet.nakshatra || "—"}</td>
              <td className="px-4 py-4 text-[var(--site-muted)]">{planet.nakshatraPada ?? "—"}</td>
              <td className="px-4 py-4">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${planet.retrograde ? "bg-orange-500/10 text-orange-700 dark:text-orange-300" : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"}`}
                >
                  {planet.retrograde ? "Retrograde" : "Direct"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EmptyNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-[var(--site-border)] px-4 py-8 text-center text-sm text-[var(--site-muted)]">
      {children}
    </div>
  );
}

function ChartList({ value, kind }: { value: unknown; kind: "aspect" | "yoga" | "dosha" }) {
  const rows = Array.isArray(value) ? value.filter(isRecord) : [];
  if (!rows.length)
    return (
      <EmptyNote>
        No {kind === "aspect" ? "planetary aspects" : `${kind}s`} are listed for this chart.
      </EmptyNote>
    );
  if (kind === "aspect")
    return (
      <div className="overflow-x-auto rounded-2xl border border-[var(--site-border)]">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-[color-mix(in_srgb,var(--site-accent)_8%,var(--site-surface))] text-xs text-[var(--site-muted)]">
            <tr>
              {["Planet", "From", "Influences", "Aspect"].map((heading) => (
                <th
                  key={heading}
                  className="px-4 py-3 font-semibold"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--site-border)]">
            {rows.map((row, index) => (
              <tr key={`${label(row.planet)}-${index}`}>
                <td className="px-4 py-3 font-semibold text-[var(--site-text)]">
                  {label(row.planet) || "—"}
                </td>
                <td className="px-4 py-3 text-[var(--site-muted)]">
                  House {label(row.fromHouse) || "—"} · {label(row.fromSign) || "—"}
                </td>
                <td className="px-4 py-3 text-[var(--site-muted)]">
                  House {label(row.aspectHouse) || "—"} · {label(row.aspectSign) || "—"}
                </td>
                <td className="px-4 py-3 text-[var(--site-muted)]">
                  {label(row.aspectType) || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {rows.map((row, index) => {
        const planets = Array.isArray(row.planets)
          ? row.planets.map(label).filter(Boolean)
          : [label(row.planet)].filter(Boolean);
        const detail = [
          row.house && `House ${label(row.house)}`,
          row.moonHouse && `Moon · House ${label(row.moonHouse)}`,
          row.jupiterHouse && `Jupiter · House ${label(row.jupiterHouse)}`,
          row.rahuHouse && `Rahu · House ${label(row.rahuHouse)}`,
          row.ketuHouse && `Ketu · House ${label(row.ketuHouse)}`,
        ].filter(Boolean) as string[];
        return (
          <article
            key={`${label(row.name)}-${index}`}
            className="rounded-2xl border border-[var(--site-border)] bg-[var(--site-bg)]/55 p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-[var(--site-text)]">
                  {label(row.name) || `${kind} ${index + 1}`}
                </h3>
                {label(row.type) && (
                  <p className="mt-1 text-xs text-[var(--site-muted)]">{label(row.type)}</p>
                )}
              </div>
              {label(row.strength) && (
                <span className="rounded-full bg-[color-mix(in_srgb,var(--site-accent)_12%,transparent)] px-2.5 py-1 text-[.65rem] font-semibold text-[var(--site-accent)]">
                  {label(row.strength)}
                </span>
              )}
            </div>
            {label(row.description) && (
              <p className="mt-3 text-sm leading-6 text-[var(--site-muted)]">
                {label(row.description)}
              </p>
            )}
            {(planets.length > 0 || detail.length > 0) && (
              <div className="mt-3 flex flex-wrap gap-2">
                {[...planets, ...detail].map((item, itemIndex) => (
                  <span
                    key={`${item}-${itemIndex}`}
                    className="rounded-full border border-[var(--site-border)] px-2.5 py-1 text-xs text-[var(--site-muted)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

function Skeleton() {
  return (
    <main className="listing-page min-h-screen px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl animate-pulse space-y-6">
        <div className="h-64 rounded-[2rem] bg-[var(--site-border)]/60" />
        <div className="grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              className="h-36 rounded-2xl bg-[var(--site-border)]/60"
              key={item}
            />
          ))}
        </div>
        <div className="h-80 rounded-[2rem] bg-[var(--site-border)]/60" />
      </div>
    </main>
  );
}

function GuestPreview({ details }: { details: GuestDetails }) {
  const dispatch = useDispatch<AppDispatch>();
  return (
    <main className="listing-page min-h-screen px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <section className="relative overflow-hidden rounded-[2rem] border border-[var(--site-border)] bg-[var(--site-surface)] p-7 shadow-xl sm:p-12">
          <Image
            src="/astro/star-moon.png"
            width={100}
            height={100}
            alt=""
            className="absolute right-10 top-8 opacity-70"
          />
          <p className="text-xs font-bold uppercase tracking-[.22em] text-[var(--site-accent)]">
            Your personal birth chart
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-.05em] text-[var(--site-text)] sm:text-6xl">
            {details.name}&apos;s Kundali
          </h1>
          <p className="mt-4 max-w-xl leading-7 text-[var(--site-muted)]">
            Your birth details are ready. Sign in to save them to your account and explore the
            complete chart.
          </p>
          <button
            type="button"
            onClick={() => dispatch(openAuthModal("signin"))}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--site-accent)] px-5 py-3 text-sm font-semibold text-white"
          >
            Sign in to save <ArrowUpRight size={16} />
          </button>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Name", details.name],
              ["Date of birth", formatDate(details.dateOfBirth)],
              ["Time of birth", formatTime(details.timeOfBirth)],
              ["Place of birth", details.birthPlace],
            ].map(([key, value]) => (
              <div
                key={key}
                className="rounded-xl border border-[var(--site-border)] p-4"
              >
                <p className="text-xs text-[var(--site-muted)]">{key}</p>
                <p className="mt-1 font-semibold text-[var(--site-text)]">{value || "—"}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default function BasicDetailDashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const pathname = usePathname();
  const authToken = useSelector((state: RootState) => state.auth.token);
  const astrology = useSelector((state: RootState) => state.astrology);
  const kundliState = useSelector((state: RootState) => state.kundli);
  const dashaState = useSelector((state: RootState) => state.dasha);
  const [guest, setGuest] = useState<GuestDetails | null>(null);
  const [guestOnly, setGuestOnly] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [active, setActive] = useState<Section>("overview");
  const [displayName, setDisplayName] = useState("");
  const [accessChecked, setAccessChecked] = useState(false);
  const [authRequired, setAuthRequired] = useState(false);
  const [missingBirth, setMissingBirth] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);
  const loadedToken = useRef<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDisplayName(sessionStorage.getItem("kundliDisplayName") || "");
      sessionStorage.removeItem("kundliDisplayName");
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const token = getCookie("token");
      const hasToken = Boolean(authToken || (typeof token === "string" && token));
      setGuestOnly(!hasToken);
      if (!hasToken) {
        try {
          const raw = localStorage.getItem("astrogati-guest-kundali");
          const parsed: unknown = raw ? JSON.parse(raw) : null;
          if (isRecord(parsed)) setGuest(parsed as GuestDetails);
        } catch {
          /* Guest details can be entered again from the birth form. */
        }
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [authToken]);

  useEffect(() => {
    const load = async () => {
      if (pathname !== "/public/freekundli/basic-detail") return;
      const cookieToken = getCookie("token");
      if (typeof cookieToken !== "string" || !cookieToken) {
        setAuthRequired(true);
        setAccessChecked(true);
        dispatch(openAuthModal("signin"));
        return;
      }
      const birthDetailsChanged =
        sessionStorage.getItem("astrogati-birth-details-updated") === "true";
      if (loadedToken.current === cookieToken && !birthDetailsChanged) return;
      if (birthDetailsChanged) sessionStorage.removeItem("astrogati-birth-details-updated");
      loadedToken.current = cookieToken;
      setAccessChecked(false);
      setAuthRequired(false);
      setMissingBirth(false);
      setLoadError(null);
      dispatch(resetKundliState());
      dispatch(resetDashaState());

      if (localStorage.getItem("astrogati-guest-kundali")) {
        const saved = await syncGuestKundaliToAccount();
        if (!saved) {
          loadedToken.current = null;
          setLoadError("Your guest birth details could not be saved. Please retry.");
          setAccessChecked(true);
          return;
        }
      }

      const profile = await dispatch(fetchBirthDetails());
      if (fetchBirthDetails.rejected.match(profile)) {
        const status = profile.payload?.status;
        if (status === 401 || status === 403) {
          setAuthRequired(true);
          dispatch(openAuthModal("signin"));
        } else if (status === 404) setMissingBirth(true);
        else setLoadError(profile.payload?.message || "We could not load your birth details.");
        setAccessChecked(true);
        return;
      }

      const results = await Promise.allSettled([
        dispatch(fetchKundli(undefined)),
        dispatch(fetchChart(undefined)),
        dispatch(fetchDashaSummary(undefined)),
      ]);
      const unauthorized = results.some(
        (result) =>
          result.status === "rejected" && (result.reason as { status?: number })?.status === 401,
      );
      if (unauthorized) {
        setAuthRequired(true);
        dispatch(openAuthModal("signin"));
      }
      setAccessChecked(true);
    };
    void load();
  }, [authToken, dispatch, pathname, retry]);

  const profile = astrology.profile;
  const birthChart = asRecord(kundliState.kundli);
  const chartData = asRecord(kundliState.chart);
  const lagna = asRecord(birthChart.lagna ?? chartData.lagna);
  const rashi = asRecord(birthChart.rashi);
  const nakshatra = asRecord(birthChart.nakshatra);
  const planets = (
    Array.isArray(birthChart.planets)
      ? birthChart.planets
      : Array.isArray(chartData.planets)
        ? chartData.planets
        : []
  ) as Planet[];
  const houses = (
    Array.isArray(birthChart.houses)
      ? birthChart.houses
      : Array.isArray(chartData.houses)
        ? chartData.houses
        : []
  ) as House[];
  const aspects = listAt<unknown>(birthChart.aspects, "aspects");
  const yogas = listAt<unknown>(birthChart.yogas, "yogas");
  const doshas = listAt<unknown>(birthChart.doshas, "doshas");
  const periods = listAt<Period>(dashaState.summary, "mahadasha");
  const loading =
    !hydrated ||
    !accessChecked ||
    astrology.loading ||
    kundliState.loadingKundli ||
    kundliState.loadingChart;
  const error = loadError || astrology.error || kundliState.errorKundli || kundliState.errorChart;
  const userName = useMemo(
    () =>
      displayName ||
      (profile?.user && typeof profile.user === "object" ? profile.user.name || "Your" : "Your"),
    [displayName, profile],
  );
  const titleName = userName === "Your" ? "Your" : `${userName}’s`;
  const location = profile?.birthPlace
    ? [profile.birthPlace.city, profile.birthPlace.state, profile.birthPlace.country]
        .filter(Boolean)
        .join(", ")
    : "";
  const timezone =
    typeof profile?.timezone === "number"
      ? `GMT ${profile.timezone >= 0 ? "+" : "−"}${String(Math.floor(Math.abs(profile.timezone))).padStart(2, "0")}:${String(Math.round(Math.abs(profile.timezone % 1) * 60)).padStart(2, "0")}`
      : "—";
  const lagnaSign = label(lagna.sign);
  const moonSign = label(rashi.sign);
  const birthNakshatra = label(nakshatra.name);

  if (!hydrated || loading) return <Skeleton />;
  if (guestOnly && guest) return <GuestPreview details={guest} />;
  if (authRequired)
    return (
      <main className="listing-page min-h-[65vh] px-4 py-20">
        <section className="mx-auto max-w-xl rounded-3xl border border-[var(--site-border)] bg-[var(--site-surface)] p-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--site-accent)_12%,transparent)] text-[var(--site-accent)]">
            <UserRound />
          </span>
          <h1 className="mt-5 text-2xl font-semibold text-[var(--site-text)]">
            Sign in to view your Kundali
          </h1>
          <p className="mt-2 text-sm leading-6 text-[var(--site-muted)]">
            Your session is missing or expired. Sign in to see your saved birth chart.
          </p>
          <button
            type="button"
            onClick={() => dispatch(openAuthModal("signin"))}
            className="mt-6 rounded-full bg-[var(--site-accent)] px-6 py-3 text-sm font-semibold text-white"
          >
            Sign in
          </button>
        </section>
      </main>
    );
  if (missingBirth)
    return (
      <main className="listing-page min-h-[65vh] px-4 py-20">
        <section className="mx-auto max-w-xl rounded-3xl border border-[var(--site-border)] bg-[var(--site-surface)] p-8 text-center">
          <Orbit
            className="mx-auto text-[var(--site-accent)]"
            size={36}
          />
          <h1 className="mt-5 text-2xl font-semibold text-[var(--site-text)]">
            Your birth chart is waiting
          </h1>
          <p className="mt-2 text-sm leading-6 text-[var(--site-muted)]">
            Add your birth date, time, and place to calculate your personal Kundali.
          </p>
          <Link
            href="/public/freekundli"
            className="button-primary mt-6"
          >
            Add birth details{" "}
            <ArrowUpRight
              className="ml-2 inline"
              size={16}
            />
          </Link>
        </section>
      </main>
    );
  if (error)
    return (
      <main className="listing-page min-h-[65vh] px-4 py-20">
        <section className="mx-auto max-w-xl rounded-3xl border border-red-300/40 bg-[var(--site-surface)] p-8 text-center">
          <h1 className="text-2xl font-semibold text-[var(--site-text)]">
            We couldn&apos;t load your chart
          </h1>
          <p className="mt-2 text-sm text-[var(--site-muted)]">{error}</p>
          <button
            onClick={() => {
              loadedToken.current = null;
              setRetry((count) => count + 1);
            }}
            className="mt-6 rounded-full bg-[var(--site-accent)] px-6 py-3 text-sm font-semibold text-white"
          >
            Try again
          </button>
        </section>
      </main>
    );

  return (
    <main className="listing-page min-h-screen px-4 pb-16 pt-7 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/kundali"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--site-muted)] hover:text-[var(--site-accent)]"
        >
          <ArrowLeft size={16} /> My Kundalis
        </Link>
        <header className="relative isolate overflow-hidden rounded-[2rem] bg-[#211629] px-6 py-8 text-white shadow-2xl sm:px-10 sm:py-11 lg:px-14">
          <Image
            src="/astro/astrology-bg.png"
            alt=""
            fill
            priority
            className="z-0 object-cover opacity-20 mix-blend-screen"
          />
          <div className="absolute -right-10 -top-20 z-0 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.24em] text-amber-300">
                <Sparkles size={14} /> Your Vedic birth chart
              </p>
              <h1 className="mt-4 text-4xl font-medium tracking-[-.055em] sm:text-6xl">
                {titleName} <span className="text-amber-300">Janam Kundali</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                A clear view of your Lagna chart, planetary placements, and the birth details behind
                your reading.
              </p>
            </div>
            <Link
              href="/public/freekundli"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Update birth details <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-xs text-white/75 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <CalendarDays
                size={15}
                className="text-amber-300"
              />
              {formatDate(profile?.dateOfBirth)}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3
                size={15}
                className="text-amber-300"
              />
              {formatTime(profile?.timeOfBirth)}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin
                size={15}
                className="text-amber-300"
              />
              {location || "Birth location"}
            </span>
            <span className="inline-flex items-center gap-2">
              <Compass
                size={15}
                className="text-amber-300"
              />
              {timezone}
            </span>
          </div>
        </header>

        <div className="sticky top-16 z-20 -mx-4 my-5 overflow-x-auto border-y border-[var(--site-border)] bg-[color-mix(in_srgb,var(--site-bg)_92%,transparent)] px-4 py-2 backdrop-blur-xl sm:static sm:mx-0 sm:my-7 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
          <nav
            aria-label="Kundali sections"
            className="flex min-w-max gap-1 rounded-full border border-[var(--site-border)] bg-[var(--site-surface)] p-1 sm:inline-flex"
          >
            {SECTION_LINKS.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => setActive(section.id)}
                className={`rounded-full px-4 py-2.5 text-xs font-semibold transition sm:px-5 sm:text-sm ${active === section.id ? "bg-[var(--site-text)] text-[var(--site-bg)] shadow-sm" : "text-[var(--site-muted)] hover:text-[var(--site-text)]"}`}
              >
                {section.label}
              </button>
            ))}
          </nav>
        </div>

        <section className="mb-6 grid gap-3 sm:grid-cols-3">
          <SummaryTile
            icon={Orbit}
            label="Lagna · Ascendant"
            value={lagnaSign}
            note="Your rising sign"
          />
          <SummaryTile
            icon={Moon}
            label="Moon sign · Rashi"
            value={moonSign}
            note={
              formatDegree(rashi.degree) === "—"
                ? "Your emotional nature"
                : `${formatDegree(rashi.degree)} lunar position`
            }
          />
          <SummaryTile
            icon={Sparkles}
            label="Birth Nakshatra"
            value={birthNakshatra}
            note={nakshatra.pada ? `Pada ${label(nakshatra.pada)}` : "Lunar constellation"}
          />
        </section>

        {active === "overview" && (
          <div className="space-y-5">
            <div className="grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
              <Panel
                title="Lagna chart"
                eyebrow="D1 · Rashi chart"
              >
                <LagnaChart
                  lagna={lagnaSign}
                  houses={houses}
                  planets={planets}
                />
              </Panel>
              <Panel
                title="Your chart at a glance"
                eyebrow="Birth reading"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ["Ascendant", lagnaSign],
                    ["Moon sign", moonSign],
                    ["Nakshatra", birthNakshatra],
                    ["Gender", profile?.gender || "—"],
                  ].map(([key, value]) => (
                    <div
                      key={key}
                      className="rounded-xl bg-[var(--site-bg)] p-4"
                    >
                      <p className="text-xs text-[var(--site-muted)]">{key}</p>
                      <p className="mt-1 font-semibold text-[var(--site-text)]">{value || "—"}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-6 text-[var(--site-muted)]">
                  These placements are calculated from the date, time, and place of birth saved to
                  your profile.
                </p>
              </Panel>
            </div>
            <Panel
              title="Planetary aspects"
              eyebrow="Graha drishti"
            >
              <p className="-mt-3 mb-4 text-sm leading-6 text-[var(--site-muted)]">
                See which houses each planet influences in your birth chart.
              </p>
              <ChartList
                value={aspects}
                kind="aspect"
              />
            </Panel>
          </div>
        )}

        {active === "planets" && (
          <Panel
            title="Planetary positions"
            eyebrow="Graha placements"
          >
            <p className="-mt-3 mb-5 text-sm text-[var(--site-muted)]">
              Positions returned for your birth chart, including sign, degree, nakshatra, pada, and
              retrograde motion.
            </p>
            <PlanetTable planets={planets} />
          </Panel>
        )}

        {active === "dasha" && (
          <div className="space-y-5">
            <Panel
              title="Current planetary periods"
              eyebrow="Vimshottari dasha"
            >
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Mahadasha", dashaState.summary?.currentMahadasha],
                  ["Antardasha", dashaState.summary?.currentAntardasha],
                  ["Pratyantardasha", dashaState.summary?.currentPratyantardasha],
                ].map(([key, value]) => (
                  <div
                    key={String(key)}
                    className="rounded-xl bg-[var(--site-bg)] p-4"
                  >
                    <span className="text-xs uppercase tracking-wider text-[var(--site-muted)]">
                      {String(key)}
                    </span>
                    <strong className="mt-1 block text-sm text-[var(--site-text)]">
                      {currentPeriod(value)}
                    </strong>
                  </div>
                ))}
              </div>
            </Panel>
            <DashaTimeline
              key={profile?.updatedAt ?? "current-profile"}
              mahadashas={periods}
            />
          </div>
        )}

        {active === "insights" && (
          <div className="space-y-5">
            <Panel
              title="Yogas"
              eyebrow="Chart combinations"
            >
              <ChartList
                value={yogas}
                kind="yoga"
              />
            </Panel>
            <Panel
              title="Doshas"
              eyebrow="Chart considerations"
            >
              <ChartList
                value={doshas}
                kind="dosha"
              />
            </Panel>
          </div>
        )}

        {active === "birth" && (
          <Panel
            title="Birth details used for this chart"
            eyebrow="Your saved profile"
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Name", userName],
                ["Gender", profile?.gender || "—"],
                ["Date of birth", formatDate(profile?.dateOfBirth)],
                ["Time of birth", formatTime(profile?.timeOfBirth)],
                ["Place of birth", location || "—"],
                ["Latitude", String(profile?.birthPlace?.latitude ?? "—")],
                ["Longitude", String(profile?.birthPlace?.longitude ?? "—")],
                ["Timezone", timezone],
              ].map(([key, value]) => (
                <div
                  key={key}
                  className="rounded-xl border border-[var(--site-border)] bg-[var(--site-bg)]/50 p-4"
                >
                  <p className="text-xs text-[var(--site-muted)]">{key}</p>
                  <p className="mt-1 break-words font-semibold text-[var(--site-text)]">{value}</p>
                </div>
              ))}
            </div>
            <Link
              href="/public/freekundli"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--site-accent)]"
            >
              Edit birth details <ArrowUpRight size={16} />
            </Link>
          </Panel>
        )}
      </div>
    </main>
  );
}
