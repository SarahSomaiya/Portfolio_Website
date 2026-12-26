import { useEffect, useState } from "react";

interface BatteryManagerLike extends EventTarget {
  level: number;
  charging: boolean;
  addEventListener(type: "levelchange" | "chargingchange", listener: () => void): void;
  removeEventListener(type: "levelchange" | "chargingchange", listener: () => void): void;
}

type NavigatorWithBattery = Navigator & {
  getBattery?: () => Promise<BatteryManagerLike>;
};

export interface BatteryStatusState {
  supported: boolean;
  level: number | null;
  charging: boolean | null;
}

export interface LocalClockState {
  now: Date;
  timeZone: string | undefined;
  locale: string | undefined;
}

function readBrowserTimeZone(): string | undefined {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || undefined;
  } catch {
    return undefined;
  }
}

function readBrowserLocale(): string | undefined {
  if (typeof navigator === "undefined") return undefined;
  return navigator.languages?.[0] || navigator.language || undefined;
}

/**
 * Tracks browser online/offline interface state using navigator.onLine
 * and online/offline window events (does not probe remote hosts).
 */
export function useNetworkStatus(): boolean {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

  useEffect(() => {
    const syncOnline = () => setIsOnline(navigator.onLine);
    syncOnline();
    window.addEventListener("online", syncOnline);
    window.addEventListener("offline", syncOnline);
    return () => {
      window.removeEventListener("online", syncOnline);
      window.removeEventListener("offline", syncOnline);
    };
  }, []);

  return isOnline;
}

/**
 * Reads device battery percentage & charging status via Battery Status API
 * where supported; returns null values if unavailable or denied.
 */
export function useBatteryStatus(): BatteryStatusState {
  const [battery, setBattery] = useState<BatteryStatusState>({
    supported: false,
    level: null,
    charging: null,
  });

  useEffect(() => {
    if (typeof navigator === "undefined") return;
    const nav = navigator as NavigatorWithBattery;
    if (typeof nav.getBattery !== "function") {
      setBattery({ supported: false, level: null, charging: null });
      return;
    }

    let cancelled = false;
    let manager: BatteryManagerLike | null = null;
    let handleUpdate: (() => void) | null = null;

    nav
      .getBattery()
      .then((bat) => {
        if (cancelled) return;
        manager = bat;
        const update = () => {
          if (cancelled) return;
          const pct =
            typeof bat.level === "number" && Number.isFinite(bat.level)
              ? Math.max(0, Math.min(100, Math.round(bat.level * 100)))
              : null;
          setBattery({
            supported: pct !== null,
            level: pct,
            charging: typeof bat.charging === "boolean" ? bat.charging : null,
          });
        };
        handleUpdate = update;
        update();
        bat.addEventListener("levelchange", update);
        bat.addEventListener("chargingchange", update);
      })
      .catch(() => {
        if (!cancelled) {
          setBattery({ supported: false, level: null, charging: null });
        }
      });

    return () => {
      cancelled = true;
      if (manager && handleUpdate) {
        manager.removeEventListener("levelchange", handleUpdate);
        manager.removeEventListener("chargingchange", handleUpdate);
      }
    };
  }, []);

  return battery;
}

/**
 * Tracks visitor's local wall-clock time, detected IANA timezone, and browser locale.
 * In "minute" mode, aligns updates to minute boundaries instead of rapid polling.
 */
export function useLocalClock(tickMode: "minute" | "second" = "minute"): LocalClockState {
  const [state, setState] = useState<LocalClockState>(() => ({
    now: new Date(),
    timeZone: readBrowserTimeZone(),
    locale: readBrowserLocale(),
  }));

  useEffect(() => {
    let timerId: number | null = null;

    const refresh = () => {
      setState({
        now: new Date(),
        timeZone: readBrowserTimeZone(),
        locale: readBrowserLocale(),
      });
    };

    const scheduleNext = () => {
      const current = new Date();
      const delayMs =
        tickMode === "second"
          ? 1000 - current.getMilliseconds() + 15
          : (60 - current.getSeconds()) * 1000 - current.getMilliseconds() + 50;
      timerId = window.setTimeout(() => {
        refresh();
        scheduleNext();
      }, Math.max(100, delayMs));
    };

    refresh();
    scheduleNext();

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        refresh();
      }
    };

    window.addEventListener("focus", refresh);
    window.addEventListener("languagechange", refresh);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("languagechange", refresh);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [tickMode]);

  return state;
}

/**
 * Returns Sunday-through-Saturday short weekday labels localized to the visitor's locale.
 */
export function getLocalizedWeekdayLabels(
  locale?: string,
  timeZone?: string
): string[] {
  try {
    const fmt = new Intl.DateTimeFormat(locale, {
      weekday: "short",
      timeZone,
    });
    // Jan 4, 2026 is a Sunday in Gregorian UTC/local noon
    return Array.from({ length: 7 }, (_, dayIdx) =>
      fmt.format(new Date(Date.UTC(2026, 0, 4 + dayIdx, 12, 0, 0))).slice(0, 2)
    );
  } catch {
    return ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  }
}
