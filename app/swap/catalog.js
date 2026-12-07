"use client";
import { useEffect, useState } from "react";
import { parseCSV, groupInvasives } from "./lib";

export const CATALOG_URL = "/ma_invasive_native_5_choices.csv";

// Other scientific names scans commonly return for plants in the CSV.
const SYNONYMS = {
  "reynoutria japonica": "fallopia japonica",
  "polygonum cuspidatum": "fallopia japonica",
  "persicaria perfoliata": "polygonum perfoliatum",
  "vincetoxicum nigrum": "cynanchum louiseae",
  "vincetoxicum rossicum": "cynanchum rossicum",
  "ranunculus ficaria": "ficaria verna",
  "eulalia viminea": "microstegium vimineum",
  "elodea densa": "egeria densa",
};

const binomial = (s = "") => {
  const b = s.toLowerCase().replace(/[()×]/g, " ").replace(/\bx\b/g, " ").trim().split(/\s+/).slice(0, 2).join(" ");
  return SYNONYMS[b] || b;
};
const norm = (s = "") => s.toLowerCase().replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim();

/** rows from the CSV -> lookup tables */
export function buildCatalog(rows) {
  const list = groupInvasives(rows);
  const bySci = new Map();
  const byCommon = new Map();
  for (const d of list) {
    bySci.set(binomial(d.sci), d);
    // MDAR-style common names are comma-separated ("burning bush, winged euonymus")
    for (const c of d.common.split(",")) if (norm(c)) byCommon.set(norm(c), d);
  }
  return { list, bySci, byCommon };
}

/** the CSV entry for a detected plant, or null */
export function findInvasive(catalog, plant) {
  if (!catalog || !plant) return null;
  return catalog.bySci.get(binomial(plant.scientificName)) || catalog.byCommon.get(norm(plant.name)) || null;
}

/** Did the scan itself call this plant invasive? ("non-invasive" / "not invasive" don't count.) */
export function flaggedInvasive(plant) {
  const status = (plant?.nativeStatus || "").toLowerCase();
  const risk = (plant?.invasiveRisk || "").toLowerCase();
  const saysInvasive = /\binvasive\b/.test(status) && !/non-?\s?invasive|not invasive|no invasive/.test(status);
  return saysInvasive || risk.startsWith("high");
}

/** THE GATE: the swap workflow only runs when this is true. */
export function isInvasivePlant(plant, catalog) {
  return flaggedInvasive(plant) || Boolean(findInvasive(catalog, plant));
}

/**
 * The invasive record the workflow works from.
 * Prefers the 5 vetted natives from the CSV; falls back to the natives the scan itself recommended.
 */
export function swapTarget(plant, catalog, fallbackNatives = []) {
  const hit = findInvasive(catalog, plant);
  if (hit) return { sci: plant.scientificName || hit.sci, common: plant.name || hit.common, natives: hit.natives, source: "catalog" };
  return {
    sci: plant.scientificName,
    common: plant.name,
    natives: fallbackNatives.slice(0, 5).map((r) => ({ sci: r.scientificName, common: r.name, basis: "from your scan" })),
    source: "scan",
  };
}

export function useSwapCatalog() {
  const [catalog, setCatalog] = useState(null);
  useEffect(() => {
    let live = true;
    fetch(CATALOG_URL)
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((t) => live && setCatalog(buildCatalog(parseCSV(t))))
      .catch(() => live && setCatalog(buildCatalog([])));
    return () => { live = false; };
  }, []);
  return catalog;
}
