import React from 'react';
import { FileCheck2, ShieldCheck } from 'lucide-react';
import { ESSENTIAL_DOCUMENTS } from '../data/content';

interface EssentialDocumentsProps {
  compact?: boolean;
}

export default function EssentialDocuments({ compact = false }: EssentialDocumentsProps) {
  return (
    <div className="space-y-8">
      <div className={compact ? 'space-y-2' : 'max-w-3xl space-y-3'}>
        <div className="inline-flex items-center gap-2 text-xs font-bold text-forest uppercase tracking-widest bg-sage px-3 py-1 rounded-full border border-forest/15">
          <FileCheck2 className="w-3.5 h-3.5 text-forest" />
          <span>आवश्यक संस्थागत दस्तावेज एवं पंजीयन</span>
        </div>
        <h2 className={`font-heading font-extrabold text-forest-deep tracking-tight ${compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'}`}>
          Legal Registrations &amp; Essential Documents
        </h2>
        <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
          Unnayan Jan Vikas Samiti operates with complete statutory compliance, holding essential registrations for transparent CSR collaborations, government partnerships, and institutional grants.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {ESSENTIAL_DOCUMENTS.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-2xl border border-ivory-border p-6 shadow-subtle hover:shadow-card transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-xl bg-sage/60 flex items-center justify-center text-forest shrink-0">
                  <ShieldCheck className="w-5 h-5 text-forest" />
                </div>
                <span className="text-[11px] font-bold text-gold-dark bg-gold/15 px-2.5 py-1 rounded-full border border-gold/30">
                  {doc.badge}
                </span>
              </div>

              <div>
                <h3 className="font-heading font-bold text-forest-deep text-lg">
                  {doc.titleHi}
                </h3>
                <p className="text-xs font-semibold text-forest mt-0.5">
                  {doc.titleEn} • {doc.subtitle}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-charcoal-light leading-relaxed">
                {doc.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
