import { BadgeDollarSign, ShieldCheck } from 'lucide-react';
import type { Offer } from '../types';

interface OfferOpsPanelProps {
  offers: Offer[];
}

export function OfferOpsPanel({ offers }: OfferOpsPanelProps) {
  return (
    <section className="panel">
      <div className="flex items-center gap-3">
        <span className="icon-badge icon-success">
          <BadgeDollarSign className="h-5 w-5" />
        </span>
        <div>
          <p className="eyebrow">Offer Ops</p>
          <h2 className="text-primary text-xl font-semibold">Targeted bundles</h2>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {offers.map((offer) => (
          <article key={offer.key} className="panel-flat">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-primary font-semibold">{offer.label}</h3>
                  <span className="badge">{offer.price}</span>
                  <span className={offer.refundRisk === 'High' ? 'badge badge-danger' : offer.refundRisk === 'Medium' ? 'badge badge-warning' : 'badge badge-success'}>
                    {offer.refundRisk} refund risk
                  </span>
                </div>
                <p className="text-secondary mt-2 text-sm leading-6">{offer.eligibility}</p>
              </div>
              <span className="badge">{offer.segment}</span>
            </div>

            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-tertiary">SKU</dt>
                <dd className="text-primary mt-1 font-semibold">{offer.sku}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Window</dt>
                <dd className="text-primary mt-1 font-semibold">{offer.startsAt} to {offer.endsAt}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Economy impact</dt>
                <dd className="text-primary mt-1 font-semibold">{offer.economyImpact}</dd>
              </div>
            </dl>

            <div className="mt-4 flex flex-wrap gap-2">
              {offer.rewards.map((reward) => <span key={reward} className="badge">{reward}</span>)}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {offer.complianceFlags.map((flag) => (
                <span key={flag} className={flag.toLowerCase().includes('pending') || flag.toLowerCase().includes('draft') ? 'badge badge-warning' : 'badge badge-success'}>
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {flag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
