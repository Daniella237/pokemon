export type PokemonType = {
  id: number;
  name: string;
  image: string;
};

export type PokemonStats = Record<string, number>;

export type PokemonEvolution = {
  name: string;
  pokedexId: number;
};

export type Pokemon = {
  id: number;
  name: string;
  image: string;
  sprite: string;
  pokedexId: number;
  generation: number;
  types: PokemonType[];
  stats: PokemonStats;
  evolutions: PokemonEvolution[];
};

export type ApiTypesResponse = PokemonType[];
