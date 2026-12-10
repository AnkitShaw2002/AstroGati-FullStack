"use client";

import { useQuery } from "@tanstack/react-query";
import { getAstrologers, getGemstones } from "@/features/catalog/api/catalogApi";
import type { PageParams } from "@/features/typescript/catalog.type";

export function useAstrologersQuery(params: PageParams) {
  return useQuery({
    queryKey: ["astrologers", params],
    queryFn: () => getAstrologers(params),
    staleTime: 60_000,
  });
}

export function useGemstonesQuery(params: PageParams) {
  return useQuery({
    queryKey: ["gemstones", params],
    queryFn: () => getGemstones(params),
    staleTime: 60_000,
  });
}
