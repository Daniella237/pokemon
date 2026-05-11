import type { ApiTypesResponse, Pokemon } from "@/types/pokemon";

function apiRoot() {
  const url = process.env.NEXT_PUBLIC_API_URL;
  if (!url) throw new Error("Ajoute NEXT_PUBLIC_API_URL dans .env.local");
  return url.replace(/\/$/, "");
}

export type PokemonListQuery = {
  page: number;
  limit: number;
  name?: string;
  typeId?: number;
  typeIds?: number[];
};

export async function fetchPokemonPage(
  query: PokemonListQuery
): Promise<Pokemon[]> {
  const p = new URLSearchParams();
  p.set("page", String(query.page));
  p.set("limit", String(query.limit));
  if (query.name?.trim()) p.set("name", query.name.trim());
  if (query.typeId != null) p.set("typeId", String(query.typeId));
  query.typeIds?.forEach((id) => p.append("types", String(id)));

  const res = await fetch(`${apiRoot()}/pokemons?${p}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Erreur liste");
  return res.json();
}

export async function fetchPokemonTypes(): Promise<ApiTypesResponse> {
  const res = await fetch(`${apiRoot()}/types`, { cache: "no-store" });
  if (!res.ok) throw new Error("Erreur types");
  return res.json();
}

export async function fetchPokemonByPokedexId(
  pokedexId: number
): Promise<Pokemon> {
  const res = await fetch(`${apiRoot()}/pokemons/${pokedexId}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Introuvable");
  return res.json();
}
