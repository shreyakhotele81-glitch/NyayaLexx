import React, { useState } from 'react';
import { ArrowRight, Check, Scale } from 'lucide-react';

export default function DisclaimerModal({ isOpen, onProceed }) {
  const [agreed, setAgreed] = useState(false);

  if (!isOpen) return null;

  const handleToggleAgree = () => {
    setAgreed((prev) => !prev);
  };

  const handleAgreeClick = () => {
    setAgreed(true);
  };

  const handleProceed = () => {
    if (!agreed) return;
    onProceed();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/85 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-ivory border border-gold/50 shadow-2xl p-6 sm:p-9 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gold/30">
          <div className="w-9 h-9 bg-navy text-gold flex items-center justify-center shrink-0">
            <Scale className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Important Legal Notice
            </p>
            <h2
              id="disclaimer-modal-title"
              className="font-serif text-2xl sm:text-3xl text-navy font-semibold"
            >
              Disclaimer
            </h2>
          </div>
        </div>

        <div className="space-y-3.5 text-sm sm:text-[15px] text-charcoal/85 leading-relaxed">
          <p>
            The information provided on this website is intended solely for educational and
            informational purposes. It presents summaries and analyses of landmark judgments of
            Indian courts and should not be considered legal advice, a substitute for professional
            legal consultation, or an authoritative interpretation of the law.
          </p>
          <p>
            While every reasonable effort has been made to ensure the accuracy and reliability of
            the content, laws, judicial interpretations, and legal positions may change over time.
            Users are advised to refer to the original judgments, official court records, and
            applicable statutory provisions, or consult a qualified legal professional before
            relying on any information presented here.
          </p>
          <p>
            The creators and contributors of this website do not accept responsibility for any
            loss, damage, or legal consequence arising from reliance on the content available on
            this platform. Use of this website constitutes acknowledgment and acceptance of this
            disclaimer.
          </p>
        </div>

        {/* Tick box + "I agree" button, followed by "Proceed to Website" once agreed */}
        <div className="mt-6 pt-5 border-t border-navy/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              role="checkbox"
              aria-checked={agreed}
              aria-label="I agree to the disclaimer"
              onClick={handleToggleAgree}
              className={`w-5 h-5 border flex items-center justify-center transition-colors shrink-0 ${
                agreed
                  ? 'bg-navy border-navy text-gold'
                  : 'border-navy/40 bg-white hover:border-gold'
              }`}
            >
              {agreed && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
            </button>

            <button
              type="button"
              onClick={handleAgreeClick}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors ${
                agreed
                  ? 'bg-navy text-gold border-navy'
                  : 'border-navy/30 text-navy hover:bg-navy hover:text-white'
              }`}
            >
              I agree
            </button>
          </div>

          {agreed && (
            <button
              type="button"
              onClick={handleProceed}
              className="btn-primary px-6 py-3"
            >
              <span>Proceed to Website</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
