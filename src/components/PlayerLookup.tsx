import { FormEvent, useMemo, useState } from 'react';
import { Coins, ReceiptText, Search, ShieldCheck, UserRound } from 'lucide-react';
import type { Player } from '../types';

interface PlayerLookupProps {
  players: Player[];
  onReviewPlayer: (player: Player) => void;
}

export function PlayerLookup({ players, onReviewPlayer }: PlayerLookupProps) {
  const [query, setQuery] = useState('CBW-1024');
  const [searchedId, setSearchedId] = useState('CBW-1024');

  const player = useMemo(
    () => players.find((record) => record.id.toLowerCase() === searchedId.trim().toLowerCase()),
    [players, searchedId],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSearchedId(query);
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
          aria-label="Player ID"
        />
        <button type="submit" className="primary-button">
          <Search className="h-4 w-4" />
          Search
        </button>
      </form>

      <div className="panel-flat mt-5">
        {player ? (
          <div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-primary font-semibold">{player.displayName}</h3>
                <p className="text-tertiary mt-1 text-xs">{player.id}</p>
              </div>
              <span className={`badge ${player.accountState === 'healthy' ? 'badge-success' : 'badge-warning'}`}>
                {player.accountState}
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-tertiary">Level</dt>
                <dd className="text-primary mt-1 font-semibold">{player.level}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Lifetime spend</dt>
                <dd className="text-primary mt-1 font-semibold">${player.lifetimeSpend.toFixed(2)}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Coins</dt>
                <dd className="text-primary mt-1 font-semibold">{player.coins.toLocaleString()}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Gems</dt>
                <dd className="text-primary mt-1 font-semibold">{player.gems.toLocaleString()}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Segment</dt>
                <dd className="text-primary mt-1 font-semibold">{player.segment}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Country</dt>
                <dd className="text-primary mt-1 font-semibold">{player.country}</dd>
              </div>
            </dl>

            {player.riskFlags.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {player.riskFlags.map((flag) => (
                  <span key={flag} className="badge badge-warning">{flag}</span>
                ))}
              </div>
            ) : null}

            <div className="mt-5 grid gap-4">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <ReceiptText className="h-4 w-4" style={{ color: 'var(--success)' }} />
                  <h4 className="text-primary font-semibold">Purchase and refund history</h4>
                </div>
                <div className="space-y-2">
                  {player.purchaseHistory.length > 0 ? player.purchaseHistory.map((purchase) => (
                    <div key={purchase.id} className="compact-row">
                      <div>
                        <p className="text-primary font-semibold">{purchase.sku}</p>
                        <p className="text-tertiary text-xs">{purchase.time}</p>
                      </div>
                      <span className={purchase.status === 'refunded' ? 'badge badge-warning' : 'badge badge-success'}>
                        ${purchase.net.toFixed(2)} {purchase.status}
                      </span>
                    </div>
                  )) : <p className="text-secondary text-sm">No purchase history.</p>}
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2">
                  <Coins className="h-4 w-4" style={{ color: 'var(--warning)' }} />
                  <h4 className="text-primary font-semibold">Currency ledger</h4>
                </div>
                <div className="space-y-2">
                  {player.currencyLedger.map((entry) => (
                    <div key={entry.id} className="compact-row">
                      <div>
                        <p className="text-primary font-semibold">{entry.direction} {entry.amount.toLocaleString()} {entry.currency}</p>
                        <p className="text-tertiary text-xs">{entry.source} at {entry.time}</p>
                      </div>
                      <span className="badge">{entry.balanceAfter.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-primary font-semibold">Event exposure</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {player.eventExposure.map((exposure) => (
                    <span key={`${exposure.eventKey}-${exposure.variant}`} className="badge">
                      {exposure.eventKey}: {exposure.variant}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button type="button" className="secondary-button mt-5 w-full" onClick={() => onReviewPlayer(player)}>
              <ShieldCheck className="h-4 w-4" />
              Add Review Note
            </button>
          </div>
        ) : (
          <p className="text-secondary text-sm leading-6">
            No player record found for <span className="text-primary font-semibold">{searchedId || 'empty search'}</span>.
          </p>
        )}
      </div>
    </section>
  );
}
