import Image from "next/image";
import Link from "next/link";
import { fetchPokemonByPokedexId } from "@/lib/api";

export default async function PokemonPage({
  params,
}: {
  params: Promise<{ pokedexId: string }>;
}) {
  const { pokedexId } = await params;
  const num = Number.parseInt(pokedexId, 10);
  if (Number.isNaN(num)) {
    return (
      <div className="p-6">
        <p>Mauvais numéro.</p>
        <Link href="/" className="text-blue-600 underline">
          Retour
        </Link>
      </div>
    );
  }

  const pokemon = await fetchPokemonByPokedexId(num);

  const stats = Object.entries(pokemon.stats).filter(
    ([k]) => !k.includes("_")
  );

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6">
      <Link
        href="/"
        className="inline-flex rounded-lg border border-zinc-300 px-3 py-2 text-sm hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900"
      >
        ← Retour
      </Link>

      <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
        <div className="relative h-64 w-64 shrink-0">
          <Image
            src={pokemon.image}
            alt={pokemon.name}
            fill
            className="object-contain"
            priority
            sizes="256px"
            unoptimized
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold">{pokemon.name}</h1>
          <p className="text-zinc-500">#{pokemon.pokedexId}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {pokemon.types.map((t) => (
              <span
                key={t.id}
                className="rounded-full bg-zinc-100 px-2 py-1 text-xs dark:bg-zinc-900"
              >
                {t.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section>
        <h2 className="mb-2 text-xl font-semibold">Stats</h2>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {stats.map(([k, v]) => (
            <li
              key={k}
              className="rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-800"
            >
              <div className="text-zinc-500">{k}</div>
              <div className="text-lg font-semibold">{v}</div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-semibold">Évolutions</h2>
        {pokemon.evolutions.length === 0 ? (
          <p className="text-sm text-zinc-500">Rien ici.</p>
        ) : (
          <ul className="space-y-2">
            {pokemon.evolutions.map((evo) => (
              <li key={evo.pokedexId}>
                <Link
                  href={`/pokemon/${evo.pokedexId}`}
                  className="text-blue-600 hover:underline"
                >
                  {evo.name} (#{evo.pokedexId})
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
