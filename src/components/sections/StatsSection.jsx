import React from "react";

// ── Matches the reference: bottom-aligned row, heights step down toward
// the middle card, soft gradient tints instead of flat colors ──

export default function StatsSection() {
  return (
    <div className="statsRow">
      <style>{`
        .statsRow {
          display: flex;
          align-items: flex-end;
          gap: 1.25rem;
        }

        .statCard {
          flex: 1 1 0;
          min-width: 0;
          border-radius: 1rem;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-sizing: border-box;
        }

        .statCard--tall   { height: 280px; }
        .statCard--mid    { height: 208px; }
        .statCard--short  { height: 146px; }

        .statCard--light {
          background: linear-gradient(155deg, #FCF5FF 0%, #F1DEFB 55%, #E9D2F8 100%);
        }
        .statCard--gray {
          background: linear-gradient(155deg, #F8F8FA 0%, #EFEFF3 55%, #E7E7ED 100%);
        }
        .statCard--dark {
          background: linear-gradient(155deg, #B400FF33 20%);
          
        }

        .statValue {
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 2rem;
          line-height: 1.1;
          color: #16121C;
          margin: 0 0 0.5rem;
        }
        .statValue--white { color: #ffffff; }

        /* Card description — fixed 16px on every screen */
        .statText {
          font-family: var(--font-sans);
          font-size: 16px;
          line-height: 1.5;
          color: #6B6470;
          margin: 0;
        }
        .statText--white { color: rgba(34, 30, 30, 0.68); }

        .statNote {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.4rem;
        }
        .statNote-top {
          display: flex;
          align-items: center;
          gap: 0.2rem;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 700;
          color: #9D2867;
        }
        .statNote-rule {
          width: 2.5rem;
          height: 2px;
          background: #9D2867;
          border-radius: 2px;
        }
        .statNote-label {
          font-family: var(--font-sans);
          font-size: 0.72rem;
          color: #9C96A2;
        }

        @media (max-width: 1024px) {
          .statsRow {
            flex-wrap: wrap;
          }
          .statCard {
            flex: 1 1 calc(50% - 0.625rem);
            height: auto !important;
            min-height: 190px;
          }
        }

        @media (max-width: 560px) {
          .statCard {
            flex: 1 1 100%;
          }
        }
      `}</style>

      <div className="statCard statCard--tall statCard--light">
        <div>
          <p className="statValue">9x</p>
          <p className="statText">
            ROI on Research, maximizing outcomes for every client.
          </p>
        </div>
        <svg viewBox="0 0 200 90" className="w-full h-20" fill="none">
          <defs>
            <linearGradient id="statChartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9D2867" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#9D2867" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,80 L40,60 70,68 110,32 150,45 200,10 L200,90 0,90 Z"
            fill="url(#statChartFill)"
          />
          <polyline
            points="0,80 40,60 70,68 110,32 150,45 200,10"
            stroke="#9D2867"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="200" cy="10" r="4.5" fill="#9D2867" />
        </svg>
      </div>

      <div className="statCard statCard--mid statCard--light">
        <div>
          <p className="statValue">96%</p>
          <p className="statText">
            Client success rate's reliability through data-driven solutions.
          </p>
        </div>
        <div className="statNote">
          <span className="statNote-top">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9D2867"
              strokeWidth="3"
            >
              <path
                d="M12 19V5M5 12l7-7 7 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            8k
          </span>
          <span className="statNote-rule" />
          <span className="statNote-label">Client Success Rate</span>
        </div>
      </div>

      <div className="statCard statCard--short statCard--dark">
        <p className="statValue statValue--black">87%</p>
        <p className="statText statText--white">
          Client retention rate built on accuracy, trust &amp; insights.
        </p>
      </div>

      <div className="statCard statCard--mid statCard--light">
        <p className="statValue">$52Cr</p>
        <p className="statText">
          Saved annually through data-driven strategies.
        </p>
      </div>

      <div className="statCard statCard--tall statCard--gray">
        <p className="statValue">400+</p>
        <p className="statText">
          Data specialists support available in-house for you.
        </p>
      </div>
    </div>
  );
}
