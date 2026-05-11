"use client";

import { useEffect, useRef, useState } from "react";
import type { Pokemon } from "@/types/pokemon";
import type { ApiTypesResponse } from "@/types/pokemon";
import { fetchPokemonPage, fetchPokemonTypes } from "@/lib/api";
import { PokemonCard } from "@/components/PokemonCard";

export function PokemonList() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [types, setTypes] = useState<ApiTypesResponse>([]);
  const [selectedTypeIds, setSelectedTypeIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);
  const [name, setName] = useState("");
  const [nameSlow, setNameSlow] = useState("");
  const [hasMore, setHasMore] = useState(true);

  const bottomRef = useRef<HTMLDivElement>(null);
  const lockAppend = useRef(false);

  useEffect(() => {
    const t = setTimeout(() => setNameSlow(name), 300);
    return () => clearTimeout(t);
  }, [name]);

  useEffect(() => {
    fetchPokemonTypes()
      .then(setTypes)
      .catch(() => setError("Types : erreur"));
  }, []);

  useEffect(() => {
    lockAppend.current = true;
    setError("");
    setLoading(true);
    setPage(1);

    let stop = false;

    fetchPokemonPage({
      page: 1,
      limit,
      name: nameSlow.trim() || undefined,
      typeIds: selectedTypeIds.length ? selectedTypeIds : undefined,
    })
      .then((list) => {
        if (stop) return;
        setPokemons(list);
        setHasMore(list.length === limit);
      })
      .catch(() => {
        if (stop) return;
        setError("Liste : erreur");
        setPokemons([]);
        setHasMore(false);
      })
      .finally(() => {
        if (!stop) {
          setLoading(false);
          lockAppend.current = false;
        }
      });

    return () => {
      stop = true;
    };
  }, [limit, nameSlow, selectedTypeIds]);

  useEffect(() => {
    if (page <= 1 || lockAppend.current) return;

    let stop = false;
    setLoading(true);
    setError("");

    fetchPokemonPage({
      page,
      limit,
      name: nameSlow.trim() || undefined,
      typeIds: selectedTypeIds.length ? selectedTypeIds : undefined,
    })
      .then((list) => {
        if (stop) return;
        setHasMore(list.length === limit);
        setPokemons((old) => {
          const out = [...old];
          for (const p of list) {
            if (!out.some((x) => x.id === p.id)) out.push(p);
          }
          return out;
        });
      })
      .catch(() => {
        if (!stop) setError("Liste : erreur");
      })
      .finally(() => {
        if (!stop) setLoading(false);
      });

    return () => {
      stop = true;
    };
  }, [page, limit, nameSlow, selectedTypeIds]);

  useEffect(() => {
    const el = bottomRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        if (loading || !hasMore) return;
        setPage((n) => n + 1);
      },
      { rootMargin: "200px" }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [loading, hasMore]);

  function toggleType(id: number) {
    setSelectedTypeIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <h1 className="text-2xl font-bold">Pokédex</h1>

      <div className="grid gap-4 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800 md:grid-cols-3">
        <label className="flex flex-col gap-1 text-sm">
          Nom
          <input
            className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Chercher…"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Combien par chargement
          <select
            className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
          >
            {[20, 50, 100].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>

        <div className="text-sm">
          <div className="mb-1 font-medium">Types</div>
          <div className="flex max-h-40 flex-wrap gap-2 overflow-auto">
            {types.map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => toggleType(t.id)}
                className={`rounded-full border px-2 py-1 text-xs ${
                  selectedTypeIds.includes(t.id)
                    ? "border-blue-600 bg-blue-50 dark:bg-blue-950"
                    : "border-zinc-300 dark:border-zinc-700"
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {error && <p className="text-red-600">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {pokemons.map((p) => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </div>

      <div ref={bottomRef} className="h-8" />

      {loading && <p className="text-center text-sm text-zinc-500">Chargement…</p>}
      {!hasMore && !loading && pokemons.length > 0 && (
        <p className="text-center text-sm text-zinc-500">Plus rien à charger</p>
      )}
    </div>
  );
}
