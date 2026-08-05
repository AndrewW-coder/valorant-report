export function WeaponDecorations() {
    const style = (extra: React.CSSProperties): React.CSSProperties => ({
        position: 'fixed', opacity: 0.12, pointerEvents: 'none', zIndex: 1, ...extra,
    })

    return (
        <>
            {/* Vandal — top right */}
            <div style={style({ top: 280, right: -20, transform: 'rotate(-18deg)' })}>
                <svg width="320" height="90" viewBox="0 0 320 90" fill="none">
                    <g fill="#1a1008">
                        <rect x="0" y="35" width="60" height="16" rx="3" />
                        <rect x="5" y="28" width="18" height="8" rx="2" />
                        <rect x="55" y="28" width="130" height="30" rx="4" />
                        <rect x="95" y="56" width="22" height="28" rx="3" />
                        <path d="M95 58 Q107 68 119 58" stroke="#1a1008" strokeWidth="3" fill="none" />
                        <rect x="108" y="58" width="14" height="22" rx="2" />
                        <rect x="60" y="22" width="100" height="8" rx="2" />
                        <rect x="183" y="34" width="100" height="10" rx="5" />
                        <rect x="278" y="30" width="14" height="18" rx="3" />
                        <line x1="68" y1="28" x2="68" y2="58" stroke="#f2ead5" strokeWidth="1.5" />
                        <line x1="80" y1="28" x2="80" y2="58" stroke="#f2ead5" strokeWidth="1.5" />
                        <line x1="92" y1="28" x2="92" y2="58" stroke="#f2ead5" strokeWidth="1.5" />
                        <rect x="130" y="18" width="28" height="12" rx="2" />
                        <circle cx="144" cy="24" r="4" fill="#f2ead5" />
                        <circle cx="144" cy="24" r="1.5" fill="#1a1008" />
                    </g>
                </svg>
            </div>

            {/* Operator — left mid */}
            <div style={style({ top: 900, left: -30, transform: 'rotate(12deg)' })}>
                <svg width="400" height="80" viewBox="0 0 400 80" fill="none">
                    <g fill="#1a1008">
                        <path d="M0 30 L55 30 L60 22 L75 22 L75 55 L60 55 L55 48 L0 48 Z" />
                        <rect x="8" y="22" width="35" height="8" rx="2" />
                        <rect x="70" y="24" width="200" height="30" rx="4" />
                        <rect x="100" y="14" width="120" height="14" rx="3" />
                        <rect x="90" y="10" width="140" height="12" rx="6" />
                        <circle cx="97" cy="16" r="6" fill="#f2ead5" stroke="#1a1008" strokeWidth="2" />
                        <circle cx="97" cy="16" r="3" fill="#1a1008" />
                        <circle cx="222" cy="16" r="7" fill="#f2ead5" stroke="#1a1008" strokeWidth="2" />
                        <circle cx="222" cy="16" r="3.5" fill="#1a1008" />
                        <rect x="148" y="52" width="24" height="24" rx="3" />
                        <path d="M148 56 Q160 68 172 56" stroke="#1a1008" strokeWidth="3" fill="none" />
                        <line x1="115" y1="54" x2="105" y2="74" stroke="#1a1008" strokeWidth="4" strokeLinecap="round" />
                        <line x1="135" y1="54" x2="145" y2="74" stroke="#1a1008" strokeWidth="4" strokeLinecap="round" />
                        <rect x="268" y="32" width="118" height="12" rx="6" />
                        <rect x="376" y="28" width="16" height="20" rx="2" />
                    </g>
                </svg>
            </div>

            {/* Phantom — right mid */}
            <div style={style({ top: 1600, right: -10, transform: 'rotate(-8deg)' })}>
                <svg width="290" height="80" viewBox="0 0 290 80" fill="none">
                    <g fill="#1a1008">
                        <rect x="0" y="32" width="45" height="14" rx="3" />
                        <rect x="40" y="24" width="15" height="10" rx="2" />
                        <rect x="50" y="22" width="120" height="32" rx="4" />
                        <rect x="54" y="16" width="95" height="8" rx="2" />
                        <rect x="168" y="28" width="90" height="14" rx="7" />
                        <line x1="188" y1="28" x2="188" y2="42" stroke="#f2ead5" strokeWidth="1.5" />
                        <line x1="202" y1="28" x2="202" y2="42" stroke="#f2ead5" strokeWidth="1.5" />
                        <line x1="216" y1="28" x2="216" y2="42" stroke="#f2ead5" strokeWidth="1.5" />
                        <line x1="230" y1="28" x2="230" y2="42" stroke="#f2ead5" strokeWidth="1.5" />
                        <rect x="88" y="52" width="20" height="24" rx="3" />
                        <rect x="98" y="54" width="12" height="20" rx="2" />
                    </g>
                </svg>
            </div>

            {/* Classic pistol — bottom left */}
            <div style={style({ bottom: 300, left: 20, transform: 'rotate(20deg)' })}>
                <svg width="130" height="100" viewBox="0 0 130 100" fill="none">
                    <g fill="#1a1008">
                        <rect x="20" y="18" width="90" height="22" rx="4" />
                        <rect x="20" y="38" width="60" height="18" rx="3" />
                        <rect x="22" y="54" width="28" height="38" rx="4" />
                        <line x1="26" y1="58" x2="26" y2="86" stroke="#f2ead5" strokeWidth="1.5" />
                        <line x1="32" y1="58" x2="32" y2="86" stroke="#f2ead5" strokeWidth="1.5" />
                        <line x1="38" y1="58" x2="38" y2="86" stroke="#f2ead5" strokeWidth="1.5" />
                        <line x1="44" y1="58" x2="44" y2="86" stroke="#f2ead5" strokeWidth="1.5" />
                        <path d="M46 50 Q60 64 78 50" stroke="#1a1008" strokeWidth="3" fill="none" />
                        <rect x="55" y="46" width="7" height="14" rx="2" />
                        <rect x="78" y="22" width="40" height="10" rx="5" />
                    </g>
                </svg>
            </div>
        </>
    )
}