import { FormEvent, useMemo, useState } from 'react';
import { Search, UserRound } from 'lucide-react';
import type { Player } from '../types';

interface PlayerLookupProps {
  players: Player[];
}

export function PlayerLookup({ players }: PlayerLookupProps) {
  const [query, setQuery] = useState('CBW-1024');
  const [searchedId, setSearchedId] = useState('CBW-1024');
  const [isLoading, setIsLoading] = useState(false);

  const player = useMemo(
    () => players.find((record) => record.id.toLowerCase() === searchedId.trim().toLowerCase()),
    [players, searchedId],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    window.setTimeout(() => {
      setSearchedId(query);
      setIsLoading(false);
    }, 520);
  };

  return (
    <section className="panel">
      <div className="flex items-center gap-3">
        <span className="icon-badge icon-warning">
          <UserRound className="h-5 w-5" />
        </span>
        <div>
          <p className="eyebrow">Support Desk</p>
          <h2 className="text-primary text-xl font-semibold">Player lookup</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try CBW-1024"
          className="field flex-1"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="primary-button"
        >
          <Search className="h-4 w-4" />
          {isLoading ? 'Searching' : 'Search'}
        </button>
      </form>

      <div className="panel-flat mt-5">
        {isLoading ? (
          <div className="space-y-3">
            <div className="skeleton h-4 w-40 animate-pulse rounded" />
            <div className="grid grid-cols-2 gap-3">
              <div className="skeleton h-14 animate-pulse rounded" />
              <div className="skeleton h-14 animate-pulse rounded" />
            </div>
          </div>
        ) : player ? (
          <div>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-primary font-semibold">{player.id}</h3>
              <span className="badge badge-accent">
                Level {player.level}
              </span>
            </div>
            <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-tertiary">Coins</dt>
                <dd className="text-primary mt-1 font-semibold">{player.coins.toLocaleString()}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Country</dt>
                <dd className="text-primary mt-1 font-semibold">{player.country}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-tertiary">Last Login</dt>
                <dd className="text-primary mt-1 font-semibold">{player.lastLogin}</dd>
              </div>
            </dl>
          </div>
        ) : (
          <p className="text-secondary text-sm leading-6">
            No mock player found for <span className="text-primary font-semibold">{searchedId || 'empty search'}</span>.
          </p>
        )}
      </div>
    </section>
  );
}
