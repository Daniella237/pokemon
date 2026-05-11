import Image from "next/image";
import Link from "next/link";
import type { Pokemon } from "@/types/pokemon";

export function PokemonCard({ pokemon }: { pokemon: Pokemon }) {
  return (
    <Link
      href={`/pokemon/${pokemon.pokedexId}`}
      className="block rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="text-sm text-zinc-500">#{pokemon.pokedexId}</div>
      <div className="relative mx-auto h-40 w-40">
        <Image
          src={pokemon.image}
          alt={pokemon.name}
          fill
          className="object-contain"
          sizes="160px"
          unoptimized
        />
      </div>
      <h2 className="mt-2 text-center text-lg font-semibold">{pokemon.name}</h2>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {pokemon.types.map((t) => (
          <span
            key={t.id}
            className="rounded-full bg-zinc-100 px-2 py-1 text-xs dark:bg-zinc-900"
          >
            {t.name}
          </span>
        ))}
      </div>
    </Link>
  );
}
