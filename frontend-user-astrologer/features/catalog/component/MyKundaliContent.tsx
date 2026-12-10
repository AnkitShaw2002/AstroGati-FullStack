"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/features/redux-toolkit/store/store";
import { fetchBirthDetails } from "@/features/redux-toolkit/slice/astrology.slice";
import { fetchKundli } from "@/features/redux-toolkit/slice/kundli.slice";

export default function MyKundaliContent() {
  const dispatch = useDispatch<AppDispatch>();
  const {
    profile,
    loading: profileLoading,
    notFound,
  } = useSelector((state: RootState) => state.astrology);
  const { kundli, loadingKundli } = useSelector((state: RootState) => state.kundli);

  useEffect(() => {
    void dispatch(fetchBirthDetails());
    void dispatch(fetchKundli());
  }, [dispatch]);

  const birthPlace = useMemo(() => {
    if (!profile) return "";
    return [profile.birthPlace?.city, profile.birthPlace?.state, profile.birthPlace?.country]
      .filter(Boolean)
      .join(", ");
  }, [profile]);

  return (
    <div className="mt-8">
      {(profileLoading || loadingKundli) && (
        <div
          className="skeleton"
          aria-label="Loading your Kundali"
        />
      )}
      {!profileLoading && profile && (
        <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <span className="eyebrow">Saved birth details</span>
          <h2 className="mt-3 text-xl font-semibold">{birthPlace || "Birth profile"}</h2>
          <p className="card-meta mt-2">
            Born {profile.dateOfBirth}
            {profile.timeOfBirth ? ` at ${profile.timeOfBirth}` : ""}
          </p>
          {Boolean(kundli) && (
            <p className="mt-4 text-sm text-emerald-300">Your Kundali chart is ready.</p>
          )}
        </article>
      )}
      {!profileLoading && (notFound || !profile) && (
        <div className="empty-state">
          <p>
            You have not saved birth details yet. Add your details to create your first Kundali.
          </p>
          <Link
            className="button-primary mt-5"
            href="/public/freekundli/basic-detail"
          >
            Add birth details →
          </Link>
        </div>
      )}
      {profile && (
        <Link
          className="button-outline mt-5"
          href="/public/freekundli/basic-detail"
        >
          Create another Kundali →
        </Link>
      )}
    </div>
  );
}
