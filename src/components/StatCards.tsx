import type { SummaryStats } from '../types/api'

interface StatCardsProps {
    summary: SummaryStats
}

interface StatColProps {
    label: string
    value: string
    unit?: string
    sub?: string
}

function StatCol({ label, value, unit, sub }: StatColProps) {
    return (
        <div style={{
            padding: '18px 16px', textAlign: 'center',
            borderRight: '1px dashed var(--faded)',
            flex: 1,
        }}
        className="stat-col"
        >
            <div style={{
                fontFamily: 'var(--mono)', fontSize: '8px',
                letterSpacing: '2px', color: 'var(--rule)',
                textTransform: 'uppercase', marginBottom: '8px',
            }}>
                {label}
            </div>
            <div style={{
                fontFamily: 'var(--disp)', fontSize: '42px',
                fontWeight: 900, color: 'var(--ink)', lineHeight: 1,
            }}>
                {value}
                {unit && (
                    <span style={{ fontSize: '18px', color: 'var(--rule)', fontWeight: 700 }}>
                        {unit}
                    </span>
                )}
            </div>
            {sub && (
                <div style={{
                    fontFamily: 'var(--body-font)', fontStyle: 'italic',
                    fontSize: '11px', color: 'var(--rule)', marginTop: '5px',
                }}>
                    {sub}
                </div>
            )}
        </div>
    )
}

export function StatCards({ summary }: StatCardsProps) {
    return (
        <div>
            <div style={{
                fontFamily: 'var(--disp)', fontSize: '30px',
                fontWeight: 900, fontStyle: 'italic', color: 'var(--ink)',
                borderBottom: '2px solid var(--ink)',
                paddingBottom: '10px', marginBottom: '4px',
            }}>
                Combat Dossier — Season Summary
            </div>
            <div style={{
                fontFamily: 'var(--mono)', fontSize: '8px',
                letterSpacing: '3px', color: 'var(--rule)', marginBottom: '24px',
            }}>
                ✦  VERIFIED DISPATCH  ✦  ALL QUEUES  ✦  LAST 10 MATCHES  ✦
            </div>
            <div style={{ display: 'flex' }}>
                <StatCol label="Win Rate" value={String(summary.win_rate)} unit="%" sub="Of battles contested" />
                <StatCol label="Avg K/D" value={String(summary.avg_kd)} sub="Kills per death" />
                <StatCol label="Avg Headshot %" value={String(summary.avg_hs_pct)} unit="%" sub="Precision in the field" />
                <StatCol label="Avg DMG / Round" value={String(summary.avg_damage_per_round)} sub="Damage inflicted per round" />
            </div>
        </div>
    )
}