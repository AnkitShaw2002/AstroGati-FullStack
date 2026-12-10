"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import type { ThunkDispatch, UnknownAction } from "@reduxjs/toolkit";
import { toast } from "sonner";
import Swal from "sweetalert2";
import { deleteCookie, setCookie } from "cookies-next";
import AxiosInstance from "@/services/axios/axiosInstance";
import { endPoints } from "@/services/endpoints/endpoints";
import {
  fetchBirthDetails,
  saveBirthDetails,
  type BirthDetailsPayload,
} from "@/features/redux-toolkit/slice/astrology.slice";
import { resetKundliState } from "@/features/redux-toolkit/slice/kundli.slice";
import { resetDashaState } from "@/features/redux-toolkit/slice/dasha.slice";
import type { RootState } from "@/features/redux-toolkit/store/store";
import { useAstrologersQuery } from "@/features/catalog/hooks/useCatalogQuery";
import { openAuthModal } from "@/features/redux-toolkit/slice/authSlice";

export interface KundliBirthDetails {
  name: string;
  gender: "male" | "female" | "other";
  dateOfBirth: string;
  timeOfBirth?: string;
  birthPlace: string;
}

interface LocationSuggestion {
  id: string;
  label: string;
  city: string;
  state: string;
  country: string;
  latitude: number;
  longitude: number;
  timezoneOffset: number;
}

interface OpenMeteoResult {
  id?: number;
  name?: string;
  admin1?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  timezone?: string;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const HOURS_12 = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
const MINUTES_60 = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));

interface NewKundliFormSectionProps {
  onSaveKundli?: (details: KundliBirthDetails) => void;
  onKundliGenerated?: () => void;
  basicDetailPath?: string;
}

function getDaysInMonth(year: number, monthIndex0: number): number {
  if (!year || monthIndex0 < 0) return 31;
  return new Date(year, monthIndex0 + 1, 0).getDate();
}

function toIsoDateString(day: string, month1to12: string, year: string): string {
  if (!day || !month1to12 || !year) return "";
  const d = String(Number(day)).padStart(2, "0");
  const m = String(Number(month1to12)).padStart(2, "0");
  const y = String(Number(year)).padStart(4, "0");
  return `${y}-${m}-${d}`;
}

function parseIsoDate(iso: string): { day: string; month: string; year: string } {
  const clean = iso.slice(0, 10);
  const parts = clean.split("-");
  if (parts.length !== 3) return { day: "", month: "", year: "" };
  return {
    year: parts[0] || "",
    month: String(Number(parts[1] || 0) || ""),
    day: String(Number(parts[2] || 0) || ""),
  };
}

function to24HourTime(hour12: string, minute: string, period: "AM" | "PM"): string {
  if (!hour12 || !minute) return "12:00";
  let h = Number(hour12) % 12;
  if (period === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${String(Number(minute)).padStart(2, "0")}`;
}

function parse24HourTo12(time24: string): {
  hour12: string;
  minute: string;
  period: "AM" | "PM";
} {
  if (!time24 || !time24.includes(":")) {
    return { hour12: "", minute: "", period: "AM" };
  }
  const [hRaw, mRaw] = time24.split(":");
  const hNum = Number(hRaw);
  const mNum = Number(mRaw);
  if (Number.isNaN(hNum) || Number.isNaN(mNum)) {
    return { hour12: "", minute: "", period: "AM" };
  }
  const period: "AM" | "PM" = hNum >= 12 ? "PM" : "AM";
  const twelve = hNum % 12 === 0 ? 12 : hNum % 12;
  return {
    hour12: String(twelve).padStart(2, "0"),
    minute: String(mNum).padStart(2, "0"),
    period,
  };
}

function ianaTimezoneToOffsetHours(tzName?: string): number {
  if (!tzName) return 5.5;
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: tzName,
      timeZoneName: "longOffset",
    }).formatToParts(now);
    const offsetPart = parts.find((p) => p.type === "timeZoneName")?.value || "";
    const match = offsetPart.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
    if (!match) return 5.5;
    const sign = match[1] === "-" ? -1 : 1;
    const hours = Number(match[2] || 0);
    const mins = Number(match[3] || 0);
    return sign * (hours + mins / 60);
  } catch {
    return 5.5;
  }
}

function parseBirthPlace(rawPlace: string): {
  city: string;
  state: string;
  country: string;
} {
  const parts = rawPlace
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length >= 3) {
    return {
      city: parts[0],
      state: parts[1],
      country: parts.slice(2).join(", "),
    };
  }
  if (parts.length === 2) {
    return {
      city: parts[0],
      state: parts[1],
      country: "India",
    };
  }
  const single = parts[0] || "";
  return {
    city: single,
    state: single,
    country: "India",
  };
}

export default function NewKundliFormSection({
  onSaveKundli,
  onKundliGenerated,
  basicDetailPath = "/public/freekundli/basic-detail",
}: NewKundliFormSectionProps) {
  const router = useRouter();
  const dispatch = useDispatch<ThunkDispatch<RootState, unknown, UnknownAction>>();
  const { data: astrologersData, isFetching: astrologersLoading } = useAstrologersQuery({
    page: 1,
    limit: 3,
    search: "",
    category: "",
  });

  const { profile, saving, loading } = useSelector((state: RootState) => state.astrology);
  const authToken = useSelector((state: RootState) => state.auth.token);

  const placeWrapperRef = useRef<HTMLDivElement | null>(null);
  const datePickerRef = useRef<HTMLDivElement | null>(null);
  const timePickerRef = useRef<HTMLDivElement | null>(null);
  const hydratedProfileIdRef = useRef<string | null>(null);

  const [name, setName] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "other">("male");

  // Date parts (easy Day / Month / Year picker)
  const [birthDay, setBirthDay] = useState("");
  const [birthMonth, setBirthMonth] = useState(""); // "1".."12"
  const [birthYear, setBirthYear] = useState("");
  const [isDateOpen, setIsDateOpen] = useState(false);

  // 12-hour Time parts
  const [hour12, setHour12] = useState("");
  const [minute, setMinute] = useState("");
  const [period, setPeriod] = useState<"AM" | "PM">("AM");
  const [isTimeOpen, setIsTimeOpen] = useState(false);

  // Birth Place (Live Geocoding Dropdown)
  const [birthPlace, setBirthPlace] = useState("");
  const [selectedPlace, setSelectedPlace] = useState<LocationSuggestion | null>(null);
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [loadingPlaces, setLoadingPlaces] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [latitude, setLatitude] = useState<number | undefined>(undefined);
  const [longitude, setLongitude] = useState<number | undefined>(undefined);
  const [timezone, setTimezone] = useState<number>(5.5);
  const [formError, setFormError] = useState<string | null>(null);
  const [guestDetails, setGuestDetails] = useState<{
    name: string;
    gender: "male" | "female" | "other";
    dateOfBirth: string;
    timeOfBirth: string;
    birthPlace: string;
    payload: BirthDetailsPayload;
  } | null>(null);

  useEffect(() => {
    if (!guestDetails) return;
    void Swal.fire({
      title: "Your Kundali is ready",
      html: "<p>Continue as a guest to view your birth details. Sign in later to save them to your AstroGati account.</p>",
      icon: "success",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Continue as guest",
      denyButtonText: "Sign in to save",
      cancelButtonText: "Edit details",
      buttonsStyling: false,
      customClass: {
        popup: "astro-swal-popup",
        title: "astro-swal-title",
        htmlContainer: "astro-swal-copy",
        confirmButton: "astro-swal-confirm",
        denyButton: "astro-swal-deny",
        cancelButton: "astro-swal-cancel",
        actions: "astro-swal-actions",
      },
    }).then(async (result) => {
      if (result.isConfirmed) {
        localStorage.setItem(
          "astrogati-guest-kundali",
          JSON.stringify({ ...guestDetails, isGuest: true }),
        );
        try {
          const response = await AxiosInstance.post(endPoints.auth.guest_login, {});
          const authResponse =
            response.data && typeof response.data === "object"
              ? (response.data as Record<string, unknown>)
              : {};
          const authData =
            authResponse.data && typeof authResponse.data === "object"
              ? (authResponse.data as Record<string, unknown>)
              : authResponse;
          const guestToken = authData.accessToken ?? authData.token;
          if (typeof guestToken === "string" && guestToken) {
            setCookie("token", guestToken, { path: "/", sameSite: "lax" });
            await AxiosInstance.post(endPoints.astrology.saveDOB, guestDetails.payload);
          }
        } catch {
          deleteCookie("token", { path: "/" });
          // The saved guest snapshot still opens if the guest API is unavailable.
        }
        sessionStorage.setItem("kundliDisplayName", guestDetails.name);
        onSaveKundli?.(guestDetails);
        router.push(basicDetailPath);
      } else if (result.isDenied) dispatch(openAuthModal("signin"));
      setGuestDetails(null);
    });
  }, [basicDetailPath, dispatch, guestDetails, onSaveKundli, router]);

  // const yearsList = useMemo(() => {
  //   const currentYear = new Date().getFullYear();
  //   const list: number[] = [];
  //   for (let y = currentYear; y >= 1920; y--) {
  //     list.push(y);
  //   }
  //   return list;
  // }, []);
  const yearsList = useMemo(() => {
    const fallback: number[] = [];
    for (let y = 2026; y >= 1920; y--) {
      fallback.push(y);
    }
    return fallback;
  }, []);

  const daysInSelectedMonth = useMemo(() => {
    const y = Number(birthYear) || 2000;
    const mIdx = birthMonth ? Number(birthMonth) - 1 : 0;
    return getDaysInMonth(y, mIdx);
  }, [birthDay, birthMonth, birthYear]);

  const dateOfBirth = useMemo(
    () => toIsoDateString(birthDay, birthMonth, birthYear),
    [birthDay, birthMonth, birthYear],
  );

  const formattedDateLabel = useMemo(() => {
    if (!birthDay || !birthMonth || !birthYear) return "dd/mm/yyyy";
    const mName = MONTHS[Number(birthMonth) - 1] || "";
    return `${String(Number(birthDay)).padStart(2, "0")} ${mName} ${birthYear}`;
  }, [birthDay, birthMonth, birthYear]);

  const formattedTimeLabel = useMemo(() => {
    if (!hour12 && !minute) return "--:-- --";
    const h = hour12 || "12";
    const m = minute || "00";
    return `${h}:${m} ${period}`;
  }, [hour12, minute, period]);

  useEffect(() => {
    if (!profile) return;
    const profileKey = profile._id || "loaded";
    if (hydratedProfileIdRef.current === profileKey) return;
    hydratedProfileIdRef.current = profileKey;

    if (profile.dateOfBirth) {
      const parsedDob = parseIsoDate(profile.dateOfBirth);
      // Hydrate the form from the profile API response.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBirthDay(parsedDob.day);
      setBirthMonth(parsedDob.month);
      setBirthYear(parsedDob.year);
    }

    if (profile.timeOfBirth) {
      const parsedTime = parse24HourTo12(profile.timeOfBirth);
      setHour12(parsedTime.hour12);
      setMinute(parsedTime.minute);
      setPeriod(parsedTime.period);
    }

    if (profile.birthPlace) {
      const placeParts = [
        profile.birthPlace.city,
        profile.birthPlace.state,
        profile.birthPlace.country,
      ].filter(Boolean);
      setBirthPlace(placeParts.join(", "));

      if (typeof profile.birthPlace.latitude === "number") {
        setLatitude(profile.birthPlace.latitude);
      }
      if (typeof profile.birthPlace.longitude === "number") {
        setLongitude(profile.birthPlace.longitude);
      }
    }

    if (typeof profile.timezone === "number") {
      setTimezone(profile.timezone);
    }

    if (profile.gender === "female" || profile.gender === "other" || profile.gender === "male") {
      setGender(profile.gender);
    }

    const userObj = profile.user && typeof profile.user === "object" ? profile.user : null;
    if (userObj?.name) {
      setName(userObj.name);
    }
  }, [profile]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (placeWrapperRef.current && !placeWrapperRef.current.contains(target)) {
        setShowSuggestions(false);
      }
      if (datePickerRef.current && !datePickerRef.current.contains(target)) {
        setIsDateOpen(false);
      }
      if (timePickerRef.current && !timePickerRef.current.contains(target)) {
        setIsTimeOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Dynamically fetch matching places as the user types
  useEffect(() => {
    const query = birthPlace.split(",")[0]?.trim() || "";
    if (query.length < 2) {
      // Clear stale suggestions after the user removes the search text.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSuggestions([]);
      setLoadingPlaces(false);
      return;
    }

    if (selectedPlace && selectedPlace.label === birthPlace.trim()) {
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoadingPlaces(true);
      try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          query,
        )}&count=8&language=en&format=json`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error("Failed to fetch locations");
        const data = (await res.json()) as { results?: OpenMeteoResult[] };

        const mapped: LocationSuggestion[] = (data.results || [])
          .filter((item) => item.name)
          .map((item, idx) => {
            const cityName = item.name || "";
            const stateName = item.admin1 || "";
            const countryName = item.country || "";
            const label = [cityName, stateName, countryName].filter(Boolean).join(", ");

            return {
              id: String(item.id ?? `${label}-${idx}`),
              label,
              city: cityName,
              state: stateName,
              country: countryName,
              latitude: Number(item.latitude ?? 0),
              longitude: Number(item.longitude ?? 0),
              timezoneOffset: ianaTimezoneToOffsetHours(item.timezone),
            };
          });

        setSuggestions(mapped);
        setShowSuggestions(true);
      } catch (err) {
        if ((err as { name?: string })?.name !== "AbortError") {
          setSuggestions([]);
        }
      } finally {
        setLoadingPlaces(false);
      }
    }, 350);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [birthPlace, selectedPlace]);

  const handleSelectPlace = (item: LocationSuggestion) => {
    setBirthPlace(item.label);
    setSelectedPlace(item);
    setLatitude(item.latitude);
    setLongitude(item.longitude);
    setTimezone(item.timezoneOffset);
    setShowSuggestions(false);
  };

  const navigateToBasicDetail = () => {
    onKundliGenerated?.();
    router.push(basicDetailPath);
  };

  const handleLoadSavedKundli = async () => {
    setFormError(null);
    hydratedProfileIdRef.current = null;
    try {
      const res = await dispatch(fetchBirthDetails()).unwrap();
      if (res?.data) {
        sessionStorage.removeItem("kundliDisplayName");
        navigateToBasicDetail();
      }
    } catch {
      toast.info("No saved birth profile found yet. Enter your details below.");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setShowSuggestions(false);
    setIsDateOpen(false);
    setIsTimeOpen(false);

    const trimmedName = name.trim();
    const trimmedPlace = birthPlace.trim();

    if (!dateOfBirth || !trimmedPlace) {
      setFormError("Please select your birth date and enter your birth place.");
      return;
    }

    const time24 =
      hour12 || minute ? to24HourTime(hour12 || "12", minute || "00", period) : "12:00";

    const parsed =
      selectedPlace && selectedPlace.label === trimmedPlace
        ? {
            city: selectedPlace.city,
            state: selectedPlace.state,
            country: selectedPlace.country,
          }
        : parseBirthPlace(trimmedPlace);

    const payload: BirthDetailsPayload = {
      dateOfBirth,
      timeOfBirth: time24,
      city: parsed.city,
      state: parsed.state,
      country: parsed.country || "India",
      latitude: typeof latitude === "number" ? latitude : (latitude as unknown as string) || "",
      longitude: typeof longitude === "number" ? longitude : (longitude as unknown as string) || "",
      timezone,
      gender,
    };

    const details = {
      name: trimmedName || "User",
      gender,
      dateOfBirth,
      timeOfBirth: time24,
      birthPlace: trimmedPlace,
    };

    if (!authToken) {
      setGuestDetails({ ...details, payload });
      return;
    }

    onSaveKundli?.(details);

    try {
      await dispatch(saveBirthDetails(payload)).unwrap();
      if (trimmedName) sessionStorage.setItem("kundliDisplayName", trimmedName);
      sessionStorage.setItem("astrogati-birth-details-updated", "true");
      hydratedProfileIdRef.current = null;
      dispatch(resetKundliState());
      dispatch(resetDashaState());
      navigateToBasicDetail();
    } catch {
      // Error toast is already handled in saveBirthDetails
    }
  };

  return (
    <>
      <section
        id="fk-tool"
        className="mt-2.5 px-4 max-[900px]:order-[-2] xl:px-8"
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-stretch gap-[22px] min-[901px]:grid-cols-[minmax(0,1fr)_360px]">
          {/* Left Column: New Kundli Form */}
          <div className="relative z-40 flex min-w-0">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="@container flex h-full w-full flex-col rounded-[22px] border leading-[1.2] theme-light:border-[rgba(232,196,112,0.28)] theme-light:bg-white theme-light:shadow-[0_12px_34px_-22px_rgba(120,80,10,0.18)] theme-dark:border-[rgba(232,196,112,0.16)] theme-dark:bg-[rgba(22,17,10,0.86)]"
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center gap-3 px-7 pt-[22px] max-[620px]:px-[18px] max-[620px]:pt-4">
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full theme-light:bg-[#F2D949] theme-light:text-[#7A5A0C] theme-dark:bg-[rgba(240,223,32,0.16)] theme-dark:text-[#E8C470]">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle
                      cx="10"
                      cy="14"
                      r="5.4"
                    />
                    <path d="M14.5 9.5L20 4m0 0h-4.5M20 4v4.5" />
                  </svg>
                </span>

                <h2 className="m-0 whitespace-nowrap text-[17px] font-semibold tracking-[-0.01em] theme-light:text-[#1A1208] theme-dark:text-white">
                  New Kundli
                </h2>

                <div className="ml-auto flex flex-none items-center">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={handleLoadSavedKundli}
                      disabled={loading}
                      aria-label="Saved Kundli — Saved Kundli"
                      className="inline-flex cursor-pointer appearance-none items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] bg-transparent px-[22px] py-[11px] text-[14px] font-semibold leading-[1.2] transition-colors duration-150 max-[620px]:gap-[5px] max-[620px]:px-[13px] max-[620px]:py-[7px] max-[620px]:text-[12px] hover:bg-[rgba(242,217,74,0.1)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#EDB427] disabled:cursor-not-allowed disabled:opacity-60 theme-light:border-[rgba(200,140,30,0.7)] theme-light:text-[#A36B14] theme-dark:border-[rgba(242,217,74,0.55)] theme-dark:text-[#E8C470]"
                    >
                      <span className="max-w-[170px] truncate max-[620px]:max-w-[120px]">
                        {loading ? "Loading..." : "Saved Kundli"}
                      </span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="block h-3.5 w-3.5 flex-none max-[620px]:h-3 max-[620px]:w-3"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Form Inputs */}
              <div className="flex flex-col gap-4 px-7 pt-5 max-[620px]:px-[18px] max-[620px]:pt-[18px]">
                {/* Full Name */}
                <div className="flex min-w-0 flex-col gap-[7px]">
                  <label
                    htmlFor="fk-full-name"
                    className="flex items-baseline gap-[7px] text-[13px] font-semibold theme-light:text-[rgba(26,18,8,0.62)] theme-dark:text-white/60"
                  >
                    Full name
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-[15px] top-1/2 z-[2] flex -translate-y-1/2 theme-light:text-[#B07A12] theme-dark:text-[#E8C470]">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle
                          cx="12"
                          cy="8"
                          r="4"
                        />
                        <path d="M5 20c0-3.3 3.1-6 7-6s7 2.7 7 6" />
                      </svg>
                    </span>
                    <input
                      id="fk-full-name"
                      name="name"
                      type="text"
                      placeholder="Rahul Sharma"
                      aria-invalid="false"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border py-[14px] pl-11 pr-[15px] text-left text-[15px] leading-[1.2] outline-none transition-[background-color,border-color,box-shadow] duration-150 autofill:transition-[background-color] autofill:duration-[600000s] theme-light:border-[rgba(26,18,8,0.14)] theme-light:bg-white theme-light:text-[#1A1208] theme-light:placeholder:text-[#A89C86] theme-light:autofill:[-webkit-text-fill-color:#1A1208] theme-light:hover:border-[rgba(26,18,8,0.26)] theme-light:focus:border-[#E8B84B] theme-light:focus:shadow-[0_0_0_3px_rgba(232,184,75,0.2)] theme-dark:border-white/[0.14] theme-dark:bg-white/[0.05] theme-dark:text-white theme-dark:placeholder:text-white/35 theme-dark:autofill:[-webkit-text-fill-color:#fff] theme-dark:focus:border-[#E8C470]"
                    />
                  </div>
                </div>

                {/* Gender & Birth Date */}
                <div className="grid grid-cols-1 gap-3.5 @min-[600px]:grid-cols-2">
                  {/* Gender */}
                  <div className="flex min-w-0 flex-col gap-[7px]">
                    <span className="flex items-baseline gap-[7px] text-[13px] font-semibold theme-light:text-[rgba(26,18,8,0.62)] theme-dark:text-white/60">
                      Gender
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        aria-pressed={gender === "male"}
                        onClick={() => setGender("male")}
                        className={`flex cursor-pointer items-center justify-center gap-[9px] rounded-[14px] border-[1.5px] px-3.5 py-3 text-[14.5px] font-semibold transition-all duration-150 ${
                          gender === "male"
                            ? "border-[#E8B84B] bg-[linear-gradient(180deg,#FFF6D6_0%,#FDEFB4_100%)] text-[#1A1208] shadow-[inset_0_0_0_1px_rgba(232,184,75,0.45)] dark:border-[#F2D949] dark:bg-[rgba(242,217,73,0.22)] dark:text-[#F2D949]"
                            : "border-[rgba(26,18,8,0.12)] bg-white text-[#1A1208]/70 hover:border-[rgba(232,184,75,0.6)] dark:border-white/[0.14] dark:bg-white/[0.05] dark:text-white/60 dark:hover:border-[rgba(232,196,112,0.5)]"
                        }`}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={`h-5 w-5 ${
                            gender === "male"
                              ? "text-[#B07A12] dark:text-[#F2D949]"
                              : "text-[rgba(26,18,8,0.4)] dark:text-white/45"
                          }`}
                        >
                          <circle
                            cx="10"
                            cy="14"
                            r="5.4"
                          />
                          <path d="M14.5 9.5L20 4m0 0h-4.5M20 4v4.5" />
                        </svg>
                        <span>Male</span>
                      </button>

                      <button
                        type="button"
                        aria-pressed={gender === "female"}
                        onClick={() => setGender("female")}
                        className={`flex cursor-pointer items-center justify-center gap-[9px] rounded-[14px] border-[1.5px] px-3.5 py-3 text-[14.5px] font-semibold transition-all duration-150 ${
                          gender === "female"
                            ? "border-[#E8B84B] bg-[linear-gradient(180deg,#FFF6D6_0%,#FDEFB4_100%)] text-[#1A1208] shadow-[inset_0_0_0_1px_rgba(232,184,75,0.45)] dark:border-[#F2D949] dark:bg-[rgba(242,217,73,0.22)] dark:text-[#F2D949]"
                            : "border-[rgba(26,18,8,0.12)] bg-white text-[#1A1208]/70 hover:border-[rgba(232,184,75,0.6)] dark:border-white/[0.14] dark:bg-white/[0.05] dark:text-white/60 dark:hover:border-[rgba(232,196,112,0.5)]"
                        }`}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={`h-5 w-5 ${
                            gender === "female"
                              ? "text-[#B07A12] dark:text-[#F2D949]"
                              : "text-[rgba(26,18,8,0.4)] dark:text-white/45"
                          }`}
                        >
                          <circle
                            cx="12"
                            cy="9"
                            r="5.2"
                          />
                          <path d="M12 14.2V21M9 18h6" />
                        </svg>
                        <span>Female</span>
                      </button>
                    </div>
                  </div>

                  {/* Easy Birth Date Picker */}
                  <div
                    ref={datePickerRef}
                    className="relative flex min-w-0 flex-col gap-[7px]"
                  >
                    <label
                      htmlFor="fk-birth-date-btn"
                      className="flex items-baseline gap-[7px] text-[13px] font-semibold theme-light:text-[rgba(26,18,8,0.62)] theme-dark:text-white/60"
                    >
                      Birth date
                    </label>
                    <div className="relative w-full">
                      <button
                        id="fk-birth-date-btn"
                        type="button"
                        aria-expanded={isDateOpen}
                        onClick={() => {
                          setIsDateOpen((prev) => !prev);
                          setIsTimeOpen(false);
                        }}
                        className="flex w-full cursor-pointer items-center justify-between gap-[11px] rounded-xl border px-[15px] py-[14px] text-left text-[15px] leading-[1.2] outline-none transition-[background-color,border-color,box-shadow] duration-150 [&>svg]:opacity-100 theme-light:border-[rgba(26,18,8,0.14)] theme-light:bg-white theme-light:text-[#1A1208] theme-light:hover:border-[rgba(26,18,8,0.26)] theme-light:focus:border-[#E8B84B] theme-light:focus:shadow-[0_0_0_3px_rgba(232,184,75,0.2)] theme-light:[&>svg]:text-[#B07A12] theme-dark:border-white/[0.14] theme-dark:bg-white/[0.05] theme-dark:text-white theme-dark:focus:border-[#E8C470] theme-dark:[&>svg]:text-[#E8C470]"
                      >
                        <span className="flex items-center gap-[11px]">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="opacity-60"
                          >
                            <path d="M8 2v4" />
                            <path d="M16 2v4" />
                            <rect
                              width="18"
                              height="18"
                              x="3"
                              y="4"
                              rx="2"
                            />
                            <path d="M3 10h18" />
                          </svg>
                          <span
                            className={
                              birthDay && birthMonth && birthYear
                                ? ""
                                : "theme-light:text-[#A89C86] theme-dark:text-white/35"
                            }
                          >
                            {formattedDateLabel}
                          </span>
                        </span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="opacity-65"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>

                      {isDateOpen && (
                        <div className="absolute top-[calc(100%+6px)] right-0 left-0 z-50 rounded-xl border border-[#E8C470]/45 bg-[#1b150c] p-3 text-white shadow-xl">
                          <div className="grid grid-cols-3 gap-2">
                            {/* Day */}
                            <div>
                              <label className="mb-1 block text-[10px] font-semibold uppercase text-white/55">
                                Day
                              </label>
                              <select
                                value={birthDay}
                                onChange={(e) => setBirthDay(e.target.value)}
                                className="w-full rounded-lg border border-white/15 bg-[#261e12] px-2 py-2 text-xs text-white outline-none focus:border-[#F2D949]"
                              >
                                <option value="">DD</option>
                                {Array.from({ length: daysInSelectedMonth }, (_, i) =>
                                  String(i + 1),
                                ).map((d) => (
                                  <option
                                    key={d}
                                    value={d}
                                  >
                                    {d.padStart(2, "0")}
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* Month */}
                            <div>
                              <label className="mb-1 block text-[10px] font-semibold uppercase text-white/55">
                                Month
                              </label>
                              <select
                                value={birthMonth}
                                onChange={(e) => {
                                  const nextMonth = e.target.value;
                                  setBirthMonth(nextMonth);
                                  if (birthDay && nextMonth) {
                                    const maxD = getDaysInMonth(
                                      Number(birthYear) || 2000,
                                      Number(nextMonth) - 1,
                                    );
                                    if (Number(birthDay) > maxD) {
                                      setBirthDay(String(maxD));
                                    }
                                  }
                                }}
                                className="w-full rounded-lg border border-white/15 bg-[#261e12] px-2 py-2 text-xs text-white outline-none focus:border-[#F2D949]"
                              >
                                <option value="">MMM</option>
                                {MONTHS.map((mName, idx) => (
                                  <option
                                    key={mName}
                                    value={String(idx + 1)}
                                  >
                                    {mName}
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* Year */}
                            <div>
                              <label className="mb-1 block text-[10px] font-semibold uppercase text-white/55">
                                Year
                              </label>
                              <select
                                value={birthYear}
                                onChange={(e) => {
                                  const nextYear = e.target.value;
                                  setBirthYear(nextYear);
                                  if (birthDay && birthMonth && nextYear) {
                                    const maxD = getDaysInMonth(
                                      Number(nextYear),
                                      Number(birthMonth) - 1,
                                    );
                                    if (Number(birthDay) > maxD) {
                                      setBirthDay(String(maxD));
                                    }
                                  }
                                }}
                                className="w-full rounded-lg border border-white/15 bg-[#261e12] px-2 py-2 text-xs text-white outline-none focus:border-[#F2D949]"
                              >
                                <option value="">YYYY</option>
                                {yearsList.map((y) => (
                                  <option
                                    key={y}
                                    value={String(y)}
                                  >
                                    {y}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="mt-2.5 flex justify-end">
                            <button
                              type="button"
                              onClick={() => setIsDateOpen(false)}
                              className="cursor-pointer rounded-lg bg-[#F2D949] px-3 py-1 text-xs font-semibold text-[#1A1208]"
                            >
                              Done
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Birth Time (12-Hour) & Birth Place */}
                <div className="grid grid-cols-1 gap-3.5 @min-[600px]:grid-cols-2">
                  {/* Birth Time — Strictly 12-Hour Frame */}
                  <div
                    ref={timePickerRef}
                    className="relative flex min-w-0 flex-col gap-[7px]"
                  >
                    <label
                      htmlFor="fk-birth-time-btn"
                      className="flex items-baseline gap-[7px] text-[13px] font-semibold theme-light:text-[rgba(26,18,8,0.62)] theme-dark:text-white/60"
                    >
                      Birth time
                      <i className="text-[11px] font-medium not-italic theme-light:text-[rgba(26,18,8,0.55)] theme-dark:text-white/55">
                        12-hr · optional
                      </i>
                    </label>
                    <div className="relative w-full">
                      <button
                        id="fk-birth-time-btn"
                        type="button"
                        aria-expanded={isTimeOpen}
                        onClick={() => {
                          setIsTimeOpen((prev) => !prev);
                          setIsDateOpen(false);
                        }}
                        className="flex w-full cursor-pointer items-center justify-between gap-[11px] rounded-xl border px-[15px] py-[14px] text-left text-[15px] leading-[1.2] outline-none transition-[background-color,border-color,box-shadow] duration-150 [&>svg]:opacity-100 theme-light:border-[rgba(26,18,8,0.14)] theme-light:bg-white theme-light:text-[#1A1208] theme-light:hover:border-[rgba(26,18,8,0.26)] theme-light:focus:border-[#E8B84B] theme-light:focus:shadow-[0_0_0_3px_rgba(232,184,75,0.2)] theme-light:[&>svg]:text-[#B07A12] theme-dark:border-white/[0.14] theme-dark:bg-white/[0.05] theme-dark:text-white theme-dark:focus:border-[#E8C470] theme-dark:[&>svg]:text-[#E8C470]"
                      >
                        <span className="flex items-center gap-[11px]">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="opacity-60"
                          >
                            <circle
                              cx="12"
                              cy="12"
                              r="10"
                            />
                            <polyline points="12 6 12 12 16 14" />
                          </svg>
                          <span
                            className={
                              hour12 || minute
                                ? ""
                                : "theme-light:text-[#A89C86] theme-dark:text-white/35"
                            }
                          >
                            {formattedTimeLabel}
                          </span>
                        </span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="opacity-65"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>

                      {isTimeOpen && (
                        <div className="absolute top-[calc(100%+6px)] right-0 left-0 z-50 rounded-xl border border-[#E8C470]/45 bg-[#1b150c] p-3 text-white shadow-xl">
                          <div className="grid grid-cols-3 gap-2">
                            {/* 12-Hour */}
                            <div>
                              <label className="mb-1 block text-[10px] font-semibold uppercase text-white/55">
                                Hour (12h)
                              </label>
                              <select
                                value={hour12 || "12"}
                                onChange={(e) => setHour12(e.target.value)}
                                className="w-full rounded-lg border border-white/15 bg-[#261e12] px-2 py-2 text-xs text-white outline-none focus:border-[#F2D949]"
                              >
                                {HOURS_12.map((h) => (
                                  <option
                                    key={h}
                                    value={h}
                                  >
                                    {h}
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* Minute */}
                            <div>
                              <label className="mb-1 block text-[10px] font-semibold uppercase text-white/55">
                                Minute
                              </label>
                              <select
                                value={minute || "00"}
                                onChange={(e) => setMinute(e.target.value)}
                                className="w-full rounded-lg border border-white/15 bg-[#261e12] px-2 py-2 text-xs text-white outline-none focus:border-[#F2D949]"
                              >
                                {MINUTES_60.map((m) => (
                                  <option
                                    key={m}
                                    value={m}
                                  >
                                    {m}
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* AM / PM */}
                            <div>
                              <label className="mb-1 block text-[10px] font-semibold uppercase text-white/55">
                                AM / PM
                              </label>
                              <div className="grid grid-cols-2 gap-1">
                                {(["AM", "PM"] as const).map((ampm) => (
                                  <button
                                    key={ampm}
                                    type="button"
                                    onClick={() => setPeriod(ampm)}
                                    className={`cursor-pointer rounded-lg border py-2 text-xs font-semibold transition-colors ${
                                      period === ampm
                                        ? "border-[#F2D949] bg-[#F2D949] text-[#1A1208]"
                                        : "border-white/15 bg-[#261e12] text-white/75 hover:border-[#F2D949]/60"
                                    }`}
                                  >
                                    {ampm}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => {
                                setHour12("");
                                setMinute("");
                                setPeriod("AM");
                                setIsTimeOpen(false);
                              }}
                              className="cursor-pointer text-xs text-white/60 hover:text-white"
                            >
                              Clear
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (!hour12) setHour12("12");
                                if (!minute) setMinute("00");
                                setIsTimeOpen(false);
                              }}
                              className="cursor-pointer rounded-lg bg-[#F2D949] px-3 py-1 text-xs font-semibold text-[#1A1208]"
                            >
                              Done
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Birth Place (Live Geocoding Dropdown) */}
                  <div
                    ref={placeWrapperRef}
                    className="relative z-30 flex min-w-0 flex-col gap-[7px]"
                  >
                    <label
                      htmlFor="fk-birth-place"
                      className="flex items-baseline gap-[7px] text-[13px] font-semibold theme-light:text-[rgba(26,18,8,0.62)] theme-dark:text-white/60"
                    >
                      Birth place
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-[15px] top-1/2 z-[2] flex -translate-y-1/2 theme-light:text-[#B07A12] theme-dark:text-[#E8C470]">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />
                          <circle
                            cx="12"
                            cy="10"
                            r="2.4"
                          />
                        </svg>
                      </span>
                      <div className="relative w-full">
                        <input
                          id="fk-birth-place"
                          name="birthPlace"
                          placeholder="Start typing a city"
                          type="search"
                          autoComplete="off"
                          value={birthPlace}
                          onFocus={() => {
                            if (suggestions.length > 0) setShowSuggestions(true);
                          }}
                          onChange={(e) => {
                            setBirthPlace(e.target.value);
                            setSelectedPlace(null);
                          }}
                          className="w-full rounded-xl border py-[14px] pl-11 pr-10 text-left text-[15px] leading-[1.2] outline-none transition-[background-color,border-color,box-shadow] duration-150 autofill:transition-[background-color] autofill:duration-[600000s] theme-light:border-[rgba(26,18,8,0.14)] theme-light:bg-white theme-light:text-[#1A1208] theme-light:placeholder:text-[#A89C86] theme-light:autofill:[-webkit-text-fill-color:#1A1208] theme-light:hover:border-[rgba(26,18,8,0.26)] theme-light:focus:border-[#E8B84B] theme-light:focus:shadow-[0_0_0_3px_rgba(232,184,75,0.2)] theme-dark:border-white/[0.14] theme-dark:bg-white/[0.05] theme-dark:text-white theme-dark:placeholder:text-white/35 theme-dark:autofill:[-webkit-text-fill-color:#fff] theme-dark:focus:border-[#E8C470]"
                        />
                        {birthPlace && (
                          <button
                            type="button"
                            onClick={() => {
                              setBirthPlace("");
                              setSelectedPlace(null);
                              setSuggestions([]);
                              setShowSuggestions(false);
                            }}
                            aria-label="Clear place"
                            className="absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/10 hover:bg-black/20 dark:bg-white/10 dark:hover:bg-white/20"
                          >
                            <svg
                              width="10"
                              height="10"
                              viewBox="0 0 10 10"
                              fill="none"
                            >
                              <path
                                d="M1 1L9 9M9 1L1 9"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              />
                            </svg>
                          </button>
                        )}
                      </div>

                      {showSuggestions && (loadingPlaces || suggestions.length > 0) && (
                        <ul
                          role="listbox"
                          aria-label="Birth place suggestions"
                          className="absolute top-[calc(100%+6px)] right-0 left-0 z-50 max-h-56 overflow-y-auto rounded-xl border border-[#E8C470]/45 bg-[#1b150c] py-1 text-left shadow-xl"
                        >
                          {loadingPlaces ? (
                            <li className="px-3.5 py-2.5 text-xs text-white/65">
                              Searching places...
                            </li>
                          ) : (
                            suggestions.map((item) => (
                              <li key={item.id}>
                                <button
                                  type="button"
                                  onClick={() => handleSelectPlace(item)}
                                  className="flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs text-white transition-colors hover:bg-[#F2D949]/15 hover:text-[#F2D949]"
                                >
                                  <span className="font-medium">{item.label}</span>
                                  {item.country && (
                                    <span className="shrink-0 text-[10px] text-white/55">
                                      {item.country}
                                    </span>
                                  )}
                                </button>
                              </li>
                            ))
                          )}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="m-0 rounded-xl border border-rose-400/40 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-500 dark:text-rose-200"
                  >
                    {formError}
                  </p>
                )}

                <p className="m-0 text-[12px] leading-[1.5] theme-light:text-[#2A1F10] theme-dark:text-white/[0.38]">
                  Exact birth time fixes the Lagna - it sharpens every placement in your chart.
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={saving}
                className="mx-7 mb-[26px] mt-[18px] inline-flex cursor-pointer items-center justify-center gap-2 rounded-[14px] border-none bg-[#F2D949] px-6 py-[15px] text-[16px] font-semibold tracking-[0.01em] text-[#1A1208] shadow-[0_10px_26px_-10px_rgba(242,217,74,0.6)] transition-[transform,box-shadow,opacity] duration-150 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-12px_rgba(242,217,74,0.6)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 max-[620px]:mx-[18px] max-[620px]:mb-5 max-[620px]:mt-4"
              >
                {saving ? "Generating Kundli..." : "Generate Kundli"}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line
                    x1="5"
                    y1="12"
                    x2="19"
                    y2="12"
                  />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </form>
          </div>

          {/* Right Column: Talk to Kundli & Birth Chart Experts */}
          <div className="kundli-experts-column">
            <aside className="kundli-experts-panel">
              <h3 className="kundli-experts-title">Talk to Kundli &amp; birth chart experts</h3>

              <div className="kundli-experts-list">
                {(astrologersData?.items ?? []).map((expert) => (
                  <Link
                    key={expert.id}
                    href="/astrologers"
                    className="kundli-expert-card"
                  >
                    <div
                      className="grid h-[44px] w-[44px] shrink-0 overflow-hidden rounded-full border-2"
                      style={{ borderColor: "rgb(44, 180, 89)" }}
                    >
                      {expert.image?.trim() ? (
                        <img
                          alt={expert.name}
                          src={expert.image.trim()}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span
                          aria-label={`${expert.name} profile image unavailable`}
                          className="grid h-full w-full place-items-center bg-gradient-to-br from-amber-200 to-orange-400 text-base font-bold text-[#24170c]"
                        >
                          {expert.name.trim().charAt(0).toUpperCase() || "A"}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="kundli-expert-name">{expert.name}</div>
                      <div className="kundli-expert-specialties">
                        {expert.specialties.join(", ")}
                      </div>
                      <div className="kundli-expert-meta">
                        <svg
                          className="shrink-0"
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        {expert.rating > 0 && <span>{expert.rating.toFixed(1)}</span>}
                        {expert.price > 0 && <span>· ₹{expert.price}/min</span>}
                      </div>
                    </div>
                    <span className="kundli-expert-chat">Chat</span>
                  </Link>
                ))}
                {!astrologersLoading &&
                  !astrologersData?.error &&
                  !astrologersData?.items.length && (
                    <p className="kundli-experts-empty">No astrologers are available right now.</p>
                  )}
                {astrologersLoading && <div className="skeleton min-h-24" />}
                {astrologersData?.error && (
                  <p className="kundli-experts-empty">{astrologersData.error}</p>
                )}
              </div>

              <Link
                href="/chat-with-astrologer"
                className="kundli-experts-view-all"
              >
                View all astrologers
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
