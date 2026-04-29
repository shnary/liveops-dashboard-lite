import { UsersRound } from 'lucide-react';
import type { PlayerSegment } from '../types';

interface SegmentOverviewProps {
  segments: PlayerSegment[];
}

const priorityBadge: Record<PlayerSegment['priority'], string> = {
  Growth: 'badge-accent',
  Monetization: 'badge-success',
  Support: 'badge-warning',
};

export function SegmentOverview({ segments }: SegmentOverviewProps) {
  return (
    <section className="panel">
      <div className="flex items-center gap-3">
        <span className="icon-badge">
          <UsersRound className="h-5 w-5" />
        </span>
        <div>
          <p className="eyebrow">Segments</p>
          <h2 className="text-primary text-xl font-semibold">Audience targeting</h2>
        </div>
      </div>

      <div className="mt-5 space-y-3 md:hidden">
        {segments.map((segment) => (
          <article key={segment.name} className="panel-flat">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-primary font-semibold">{segment.name}</h3>
                <p className="text-secondary mt-1 text-sm">{segment.players.toLocaleString()} players</p>
              </div>
              <span className={`badge ${priorityBadge[segment.priority]}`}>{segment.priority}</span>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-tertiary">D1</dt>
                <dd className="text-primary mt-1 font-semibold">{segment.d1Retention}</dd>
              </div>
              <div>
                <dt className="text-tertiary">D7</dt>
                <dd className="text-primary mt-1 font-semibold">{segment.d7Retention}</dd>
              </div>
              <div>
                <dt className="text-tertiary">ARPDAU</dt>
                <dd className="text-primary mt-1 font-semibold">{segment.arpdau}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Payer conversion</dt>
                <dd className="text-primary mt-1 font-semibold">{segment.payerConversion}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-tertiary">Active offer</dt>
                <dd className="text-primary mt-1 font-semibold">{segment.liveOffer}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="mt-5 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead>
            <tr className="border-b" style={{ borderColor: 'var(--line)' }}>
              <th className="pb-3 pr-4 text-xs font-semibold uppercase text-tertiary">Segment</th>
              <th className="pb-3 pr-4 text-xs font-semibold uppercase text-tertiary">Players</th>
              <th className="pb-3 pr-4 text-xs font-semibold uppercase text-tertiary">D1</th>
              <th className="pb-3 pr-4 text-xs font-semibold uppercase text-tertiary">D7</th>
              <th className="pb-3 pr-4 text-xs font-semibold uppercase text-tertiary">D30</th>
              <th className="pb-3 pr-4 text-xs font-semibold uppercase text-tertiary">ARPDAU</th>
              <th className="pb-3 pr-4 text-xs font-semibold uppercase text-tertiary">Payer conv.</th>
              <th className="pb-3 pr-4 text-xs font-semibold uppercase text-tertiary">Active offer</th>
              <th className="pb-3 text-xs font-semibold uppercase text-tertiary">Priority</th>
            </tr>
          </thead>
          <tbody>
            {segments.map((segment) => (
              <tr key={segment.name} className="border-b last:border-b-0" style={{ borderColor: 'var(--line)' }}>
                <td className="py-3 pr-4 font-semibold text-primary">{segment.name}</td>
                <td className="py-3 pr-4 text-secondary">{segment.players.toLocaleString()}</td>
                <td className="py-3 pr-4 text-secondary">{segment.d1Retention}</td>
                <td className="py-3 pr-4 text-secondary">{segment.d7Retention}</td>
                <td className="py-3 pr-4 text-secondary">{segment.d30Retention}</td>
                <td className="py-3 pr-4 text-secondary">{segment.arpdau}</td>
                <td className="py-3 pr-4 text-secondary">{segment.payerConversion}</td>
                <td className="py-3 pr-4 text-secondary">{segment.liveOffer}</td>
                <td className="py-3">
                  <span className={`badge ${priorityBadge[segment.priority]}`}>{segment.priority}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
