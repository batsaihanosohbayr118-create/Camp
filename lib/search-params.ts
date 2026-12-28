import type { ResortFilters, SortOption } from "@/lib/data/resorts";
import { AccommodationType } from "@/lib/generated/prisma/enums";

export type RawSearchParams = Record<string, string | string[] | undefined>;

function first(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

function list(v: string | string[] | undefined) {
  if (!v) return [];
  return Array.isArray(v) ? v : v.split(",").filter(Boolean);
}

const MAX_INT = 2_147_483_647; // largest value the database columns hold

/** A number from the URL, or undefined if it isn't a usable one. */
function number(v: string | string[] | undefined) {
  const value = Number(first(v) || NaN);
  return value >= 0 && value <= MAX_INT ? value : undefined;
}

function integer(v: string | string[] | undefined) {
  const value = number(v);
  return value === undefined ? undefined : Math.floor(value);
}

const SORT_VALUES: SortOption[] = [
  "popular",
  "rating",
  "price_asc",
  "price_desc",
  "distance",
];

export function parseResortFilters(params: RawSearchParams): ResortFilters {
  const sortRaw = first(params.sort);
  const sort = SORT_VALUES.includes(sortRaw as SortOption)
    ? (sortRaw as SortOption)
    : undefined;

  return {
    q: first(params.q) || undefined,
    province: first(params.province) || undefined,
    locationSlug: first(params.location) || undefined,
    categorySlug: first(params.category) || undefined,
    landscape: first(params.landscape) || undefined,
    priceMin: integer(params.priceMin),
    priceMax: integer(params.priceMax),
    ratingMin: number(params.rating),
    distanceMax: number(params.distance),
    guests: integer(params.guests),
    duration: integer(params.duration),
    budget: integer(params.budget),
    accommodationTypes: list(params.type).filter((type) => type in AccommodationType),
    amenitySlugs: list(params.amenities),
    sort,
    page: Math.max(1, integer(params.page) ?? 1),
  };
}
