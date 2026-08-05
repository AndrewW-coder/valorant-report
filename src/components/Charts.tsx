import {
    LineChart, Line, BarChart, Bar,
    XAxis, YAxis, CartesianGrid, Tooltip,
    ReferenceLine, ResponsiveContainer, Cell,
} from 'recharts'
import type { MatchStats, SummaryStats } from '../types/api'

const INK = '#1a1008'
const RULE = '#8a7a5a'
const FADED = '#c8bc9a'
const ACCENT = '#c0351a'
const WIN = '#2a6e3f'
const LOSS = '#c0351a'
const PAPER = '#f2ead5'
const MONO = 'Courier Prime, monospace'
const DISP = 'Playfair Display, serif'

// Shared chart heading layout
function ChartHeading({ title, subtitle, sub }: { title: string; subtitle?: string; sub?: string }) {
    return (
        <div style={{ marginBottom: '6px' }}>
            <div style={{
                fontFamily: DISP, fontSize: '22px', fontWeight: 700,
                fontStyle: 'italic', color: INK,
                borderBottom: `1px solid ${INK}`, paddingBottom: '5px',
                marginBottom: '4px', display: 'flex',
                justifyContent: 'space-between', alignItems: 'baseline',
            }}>
                <span>{title}</span>
                {subtitle && (
                    <span style={{ fontFamily: MONO, fontSize: '9px', letterSpacing: '2px', color: RULE }}>
                        {subtitle}
                    </span>
                )}
            </div>
            {sub && (
                <div style={{ fontFamily: 'IM Fell English, serif', fontStyle: 'italic', fontSize: '12px', color: RULE }}>
                    {sub}
                </div>
            )}
            {/* Hand-ruled lines */}
            <div style={{
                width: '100%', height: '8px', marginBottom: '4px',
                backgroundImage: 'repeating-linear-gradient(transparent 0px, transparent 5px, rgba(138,122,90,0.2) 5px, rgba(138,122,90,0.2) 6px)',
            }} />
        </div>
    )
}

// Custom tooltip styled to match parchment theme
function ParchmentTooltip({ active, payload, label }: any) {
    if (!active || !payload?.length) return null
    return (
        <div style={{
            background: INK, color: PAPER,
            fontFamily: MONO, fontSize: '11px',
            padding: '8px 12px', border: 'none',
        }}>
            <div style={{ marginBottom: '4px', fontWeight: 700 }}>Match {label}</div>
            {payload.map((p: any, i: number) => (
                <div key={i}>{p.name}: {p.value}</div>
            ))}
        </div>
    )
}

interface KDChartProps { matches: MatchStats[]; avgKd: number }
interface HSChartProps { matches: MatchStats[]; avgHs: number }
interface AgentChartProps { agentWinRates: Record<string, number> }
interface MapChartProps { mapWinRates: Record<string, number> }

export function KDChart({ matches, avgKd }: KDChartProps) {
    const data = matches.map((m, i) => ({
        match: i + 1,
        kd: m.kd_ratio,
        dmgRound: m.damage_per_round,
        rounds: m.rounds_played,
        won: m.won,
    }))

    return (
        <div style={{ marginBottom: '48px' }}>
            <ChartHeading
                title="K/D Ratio — Recent Dispatches"
                subtitle="PER MATCH"
                sub="Green markers denote victories; red, defeats. Dashed line marks campaign average."
            />
            <ResponsiveContainer width="100%" height={280}>
                <LineChart data={data} margin={{ top: 10, right: 20, bottom: 20, left: 10 }}>
                    <CartesianGrid stroke={FADED} strokeDasharray="2 4" vertical={false} />
                    <XAxis
                        dataKey="match"
                        label={{ value: 'Match #', position: 'insideBottom', offset: -10, style: { fontFamily: MONO, fontSize: 10, fill: RULE } }}
                        tick={{ fontFamily: MONO, fontSize: 10, fill: RULE }}
                        axisLine={{ stroke: INK }}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fontFamily: MONO, fontSize: 10, fill: RULE }}
                        axisLine={false}
                        tickLine={false}
                        label={{ value: 'K/D', angle: -90, position: 'insideLeft', style: { fontFamily: MONO, fontSize: 10, fill: RULE } }}
                    />
                    <Tooltip content={<ParchmentTooltip />} />
                    <ReferenceLine
                        y={avgKd} stroke={RULE} strokeDasharray="4 4"
                        label={{ value: `avg ${avgKd}`, position: 'right', style: { fontFamily: MONO, fontSize: 10, fill: RULE } }}
                    />
                    <Line
                        type="monotone" dataKey="kd" name="K/D"
                        stroke={INK} strokeWidth={1.5} dot={false}
                    />
                    {/* Colored dots per match outcome */}
                    {data.map((d, i) => (
                        <Line
                            key={i} dataKey="kd"
                            dot={{ fill: d.won ? WIN : LOSS, r: 5, strokeWidth: 1.5, stroke: PAPER }}
                            activeDot={false} stroke="none" legendType="none"
                            data={[{ ...d, match: d.match }]}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}

export function HSChart({ matches, avgHs }: HSChartProps) {
    const data = matches.map((m, i) => ({
        match: i + 1,
        hs: m.hs_pct,
        won: m.won,
    }))

    return (
        <div style={{ marginBottom: '48px' }}>
            <ChartHeading
                title="Headshot % — Field Reports"
                subtitle="PER MATCH"
                sub="Precision indexed per engagement. A steady hand separates the correspondent from the combatant."
            />
            <ResponsiveContainer width="100%" height={280}>
                <LineChart data={data} margin={{ top: 10, right: 20, bottom: 20, left: 10 }}>
                    <CartesianGrid stroke={FADED} strokeDasharray="2 4" vertical={false} />
                    <XAxis
                        dataKey="match"
                        label={{ value: 'Match #', position: 'insideBottom', offset: -10, style: { fontFamily: MONO, fontSize: 10, fill: RULE } }}
                        tick={{ fontFamily: MONO, fontSize: 10, fill: RULE }}
                        axisLine={{ stroke: INK }}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fontFamily: MONO, fontSize: 10, fill: RULE }}
                        axisLine={false} tickLine={false}
                        label={{ value: 'HS%', angle: -90, position: 'insideLeft', style: { fontFamily: MONO, fontSize: 10, fill: RULE } }}
                    />
                    <Tooltip content={<ParchmentTooltip />} />
                    <ReferenceLine
                        y={avgHs} stroke={RULE} strokeDasharray="4 4"
                        label={{ value: `avg ${avgHs}%`, position: 'right', style: { fontFamily: MONO, fontSize: 10, fill: RULE } }}
                    />
                    <Line
                        type="monotone" dataKey="hs" name="HS%"
                        stroke={ACCENT} strokeWidth={1.5}
                        dot={(props: any) => {
                            const d = data[props.index]
                            return <circle key={props.index} cx={props.cx} cy={props.cy} r={5}
                                fill={d?.won ? WIN : LOSS} stroke={PAPER} strokeWidth={1.5} />
                        }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}

export function AgentChart({ agentWinRates }: AgentChartProps) {
    const data = Object.entries(agentWinRates).map(([agent, rate]) => ({ agent, rate }))

    return (
        <div>
            <ChartHeading
                title="Agent Win Rates"
                sub="Which operatives proved effective this campaign."
            />
            <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data} margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
                    <CartesianGrid stroke={FADED} strokeDasharray="2 4" vertical={false} />
                    <XAxis
                        dataKey="agent"
                        tick={{ fontFamily: MONO, fontSize: 10, fill: RULE }}
                        axisLine={{ stroke: INK }} tickLine={false}
                    />
                    <YAxis
                        domain={[0, 100]}
                        tick={{ fontFamily: MONO, fontSize: 10, fill: RULE }}
                        axisLine={false} tickLine={false}
                    />
                    <Tooltip content={<ParchmentTooltip />} />
                    <Bar dataKey="rate" name="Win Rate %" fill={INK} radius={[2, 2, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export function MapChart({ mapWinRates }: MapChartProps) {
    const data = Object.entries(mapWinRates).map(([map, rate]) => ({ map, rate }))

    return (
        <div>
            <ChartHeading
                title="Map Win Rates"
                sub="Territorial dominance across all active combat zones."
            />
            <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data} margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
                    <CartesianGrid stroke={FADED} strokeDasharray="2 4" vertical={false} />
                    <XAxis
                        dataKey="map"
                        tick={{ fontFamily: MONO, fontSize: 10, fill: RULE }}
                        axisLine={{ stroke: INK }} tickLine={false}
                    />
                    <YAxis
                        domain={[0, 100]}
                        tick={{ fontFamily: MONO, fontSize: 10, fill: RULE }}
                        axisLine={false} tickLine={false}
                    />
                    <Tooltip content={<ParchmentTooltip />} />
                    <Bar dataKey="rate" name="Win Rate %" fill={ACCENT} radius={[2, 2, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}