import { ArrowLeftRight, Code2, Palette, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ExchangeIllustration() {
  return (
    <div className="position-relative py-3 px-1">
      <div
        className="ss-card p-4 position-relative"
        style={{
          background: 'linear-gradient(145deg, #ffffff 0%, #f5f7ff 100%)',
          boxShadow: '0 24px 50px -18px rgba(79, 70, 229, 0.2)',
        }}
      >
        <div className="d-flex align-items-center justify-content-between mb-3">
          <span className="ss-match-pill">
            <Sparkles size={14} /> 98% Mutual Skill Match
          </span>
          <span className="small fw-semibold ss-text-muted">$0 Exchange</span>
        </div>

        <div className="row g-3 align-items-stretch">
          <div className="col-sm-6">
            <div className="bg-white rounded-4 p-3 border h-100">
              <div className="d-flex align-items-center gap-2 mb-2">
                <div
                  className="ss-avatar"
                  style={{ width: 40, height: 40, backgroundColor: '#eef2ff', color: '#4338ca' }}
                >
                  AM
                </div>
                <div>
                  <div className="fw-bold small text-dark">Aarav Mehta</div>
                  <div className="ss-text-muted" style={{ fontSize: '0.75rem' }}>
                    Frontend Engineer
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <div className="text-uppercase fw-bold ss-text-muted mb-1" style={{ fontSize: '0.68rem' }}>
                  Teaches
                </div>
                <span className="ss-skill-badge ss-skill-offering">
                  <Code2 size={13} /> React &amp; JS
                </span>
              </div>
              <div className="mt-2">
                <div className="text-uppercase fw-bold ss-text-muted mb-1" style={{ fontSize: '0.68rem' }}>
                  Learns
                </div>
                <span className="ss-skill-badge ss-skill-learning">
                  <Palette size={13} /> UI/UX Design
                </span>
              </div>
            </div>
          </div>

          <div className="col-sm-6">
            <div className="bg-white rounded-4 p-3 border h-100">
              <div className="d-flex align-items-center gap-2 mb-2">
                <div
                  className="ss-avatar"
                  style={{ width: 40, height: 40, backgroundColor: '#f5f3ff', color: '#6d28d9' }}
                >
                  ML
                </div>
                <div>
                  <div className="fw-bold small text-dark">Maya Lin</div>
                  <div className="ss-text-muted" style={{ fontSize: '0.75rem' }}>
                    Product Designer
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <div className="text-uppercase fw-bold ss-text-muted mb-1" style={{ fontSize: '0.68rem' }}>
                  Teaches
                </div>
                <span className="ss-skill-badge ss-skill-offering">
                  <Palette size={13} /> UI/UX Design
                </span>
              </div>
              <div className="mt-2">
                <div className="text-uppercase fw-bold ss-text-muted mb-1" style={{ fontSize: '0.68rem' }}>
                  Learns
                </div>
                <span className="ss-skill-badge ss-skill-learning">
                  <Code2 size={13} /> React &amp; JS
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-center my-3">
          <div
            className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill text-white fw-semibold small"
            style={{
              background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
              boxShadow: '0 8px 20px -6px rgba(79, 70, 229, 0.5)',
            }}
          >
            <ArrowLeftRight size={15} />
            <span>1-on-1 Weekly Knowledge Swap</span>
          </div>
        </div>

        <div className="bg-white rounded-4 p-3 border d-flex align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center gap-2">
            <CheckCircle2 size={18} className="text-success flex-shrink-0" />
            <span className="small fw-medium text-dark">
              “Traded 3 React hook sessions for a full Figma portfolio critique!”
            </span>
          </div>
          <span className="badge rounded-pill text-bg-light border small flex-shrink-0">
            Verified Swap
          </span>
        </div>
      </div>
    </div>
  );
}
