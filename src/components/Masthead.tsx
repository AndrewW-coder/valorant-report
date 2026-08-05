const TICKER_ITEMS = [
    { label: 'BREAKING', text: 'Radiant tier fracas erupts on Ascent — full coverage inside' },
    { label: 'REPORT', text: 'Jett usage falls for third consecutive act' },
    { label: 'ANALYSIS', text: 'Headshot percentages at historic low this episode' },
    { label: 'DISPATCH', text: 'New operator found dominant on long-range sightlines' },
    { label: 'BULLETIN', text: 'Chamber rework draws ire of professional circuit' },
]

// Duplicate items so the ticker loops seamlessly
const TICKER_DOUBLED = [...TICKER_ITEMS, ...TICKER_ITEMS]

export function Masthead() {
    return (
        <>
            <header style={{
                position: 'sticky', top: 0, zIndex: 100,
                background: 'var(--aged)',
                borderBottom: '4px double var(--ink)',
                padding: '14px 40px 10px',
                textAlign: 'center',
                boxShadow: '0 3px 12px rgba(26,16,8,0.15)',
            }}>
                <div style={{
                    borderTop: '1px solid var(--ink)',
                    borderBottom: '1px solid var(--ink)',
                    padding: '3px 0', marginBottom: '6px',
                    fontFamily: 'var(--mono)', fontSize: '9px',
                    letterSpacing: '2px', color: 'var(--rule)',
                    display: 'flex', justifyContent: 'space-between',
                }}>
                    <span>EST. PATCH 10.03</span>
                    <span>★  OFFICIAL RECORD  ★</span>
                    <span>FIVE ROUNDS OR BUST</span>
                </div>

                <div style={{
                    fontFamily: 'UnifrakturMaguntia, cursive',
                    fontSize: '58px', lineHeight: 1,
                    color: 'var(--ink)', letterSpacing: '1px',
                    margin: '4px 0 2px',
                    textShadow: '2px 2px 0 rgba(26,16,8,0.08)',
                }}>
                    The Valorant Report
                </div>

                <div style={{
                    fontFamily: 'var(--body-font)',
                    fontStyle: 'italic', fontSize: '12px',
                    color: 'var(--rule)', letterSpacing: '0.5px',
                }}>
                    All The Frags Fit To Print — Competitive Intelligence Since Episode I
                </div>

                <div style={{ borderTop: '2px solid var(--ink)', marginTop: '8px' }} />
            </header>

            {/* Ticker */}
            <div style={{
                background: 'var(--ink)', overflow: 'hidden',
                padding: '6px 0', position: 'relative', zIndex: 2,
            }}>
                <div style={{
                    display: 'flex', gap: '60px', whiteSpace: 'nowrap',
                    animation: 'ticker 28s linear infinite',
                }}>
                    {TICKER_DOUBLED.map((item, i) => (
                        <span key={i} style={{
                            fontFamily: 'var(--disp)', fontSize: '13px',
                            fontWeight: 700, color: 'var(--parchment)', flexShrink: 0,
                        }}>
                            <em style={{
                                fontFamily: 'var(--mono)', fontSize: '9px',
                                color: 'var(--accent)', letterSpacing: '2px',
                                fontStyle: 'normal', marginRight: '8px',
                            }}>
                                {item.label}
                            </em>
                            {item.text}
                        </span>
                    ))}
                </div>
            </div>

            {/* Ticker keyframe — injected once */}
            <style>{`
                @keyframes ticker {
                    0%   { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
            `}</style>
        </>
    )
}