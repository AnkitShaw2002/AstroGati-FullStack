import AxiosInstance from "@/services/axios/axiosInstance";
import { endPoints } from "@/services/endpoints/endpoints";
import type { BirthDetailsPayload } from "@/features/redux-toolkit/slice/astrology.slice";

let activeSync: Promise<boolean> | null = null;

export function syncGuestKundaliToAccount(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (activeSync) return activeSync;

  const raw = localStorage.getItem("astrogati-guest-kundali");
  if (!raw) return Promise.resolve(true);

  let guest: { payload?: BirthDetailsPayload };
  try {
    const snapshot: unknown = JSON.parse(raw);
    if (typeof snapshot !== "object" || snapshot === null || !("payload" in snapshot)) {
      return Promise.resolve(false);
    }
    guest = snapshot as { payload?: BirthDetailsPayload };
  } catch {
    return Promise.resolve(false);
  }
  if (!guest.payload) return Promise.resolve(false);

  activeSync = AxiosInstance.post(endPoints.astrology.saveDOB, guest.payload)
    .then(() => {
      localStorage.removeItem("astrogati-guest-kundali");
      return true;
    })
    .catch(() => false)
    .finally(() => {
      activeSync = null;
    });

  return activeSync;
}
