import { usePlayer } from './hooks/usePlayer'
import { Masthead } from './components/Masthead'
import { SearchBar } from './components/SearchBar'
import { StatCards } from './components/StatCards'
import { KDChart, HSChart, AgentChart, MapChart } from './components/Charts'
import { WeaponDecorations } from './components/WeaponDecorations'
import { ProLeaderboard } from './components/ProLeaderboard'

const ORNAMENT_STYLE: React.CSSProperties = {
  textAlign: 'center',
  fontFamily: 'IM Fell English, serif',
  color: 'var(--faded)', fontSize: '16px',
  letterSpacing: '10px', padding: '16px 0 8px', opacity: 0.7,
}

const SECTION_LABEL_STYLE: React.CSSProperties = {
  fontFamily: 'var(--mono)', fontSize: '8px',
  letterSpacing: '3px', color: 'var(--accent)',
  textTransform: 'uppercase', marginBottom: '6px',
  transform: 'rotate(-0.8deg)', display: 'inline-block',
  border: '1px solid var(--accent)', padding: '2px 8px', opacity: 0.75,
}

export default function App() {
  const { data, loading, error, search } = usePlayer()

  return (
    <>
      <WeaponDecorations />
      <Masthead />

      <div style={{
        maxWidth: '900px', margin: '0 auto',
        padding: '40px 40px 120px', position: 'relative', zIndex: 2,
      }}>
        {/* Dateline */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontFamily: 'var(--mono)', fontSize: '9px',
          letterSpacing: '1.5px', color: 'var(--rule)',
          paddingBottom: '8px', borderBottom: '1px solid var(--rule)',
          marginBottom: '50px',
        }}>
          <span>COMPETITIVE DIVISION — UNRANKED TO RADIANT</span>
          <span>ALL QUEUES · ALL MAPS</span>
        </div>
        {/* Search */}
        <div style={{ marginBottom: '16px' }}>
          <SearchBar onSearch={search} loading={loading} error={error} />
        </div>

        <div style={ORNAMENT_STYLE}>✦  ✦  ✦</div>

        {/* Stat cards */}
        <div style={{ margin: '32px 0' }}>
          <div style={SECTION_LABEL_STYLE}>Combat Record — Summary Dispatch</div>
          {data
            ? <StatCards summary={data.summary} />
            : <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '2px', color: 'var(--rule)', padding: '40px 0', textAlign: 'center' }}>Awaiting dispatch…</div>
          }
        </div>

        <div style={ORNAMENT_STYLE}>— ◆ —</div>

        {/* K/D trend */}
        {data && (
          <div style={{ margin: '32px 0' }}>
            <div style={SECTION_LABEL_STYLE}>Frontline Report — Kill/Death</div>
            <div style={{ transform: 'rotate(-0.5deg)' }}>
              <KDChart matches={data.matches} avgKd={data.summary.avg_kd} />
            </div>
          </div>
        )}

        <div style={ORNAMENT_STYLE}>✦  ✦  ✦</div>

        {/* HS% trend */}
        {data && (
          <div style={{ margin: '32px 0' }}>
            <div style={SECTION_LABEL_STYLE}>Marksman's Log — Headshot Analysis</div>
            <div style={{ transform: 'rotate(0.6deg)' }}>
              <HSChart matches={data.matches} avgHs={data.summary.avg_hs_pct} />
            </div>
          </div>
        )}

        <div style={ORNAMENT_STYLE}>— ◆ —</div>

        {/* Agent + Map side by side */}
        {data && (
          <div style={{ margin: '32px 0' }}>
            <div style={SECTION_LABEL_STYLE}>Operative Profiles & Theatre of Operations</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2px 1fr', gap: '0 20px' }}>
              <AgentChart agentWinRates={data.summary.agent_win_rates} />
              {/* Column rule */}
              <div style={{
                background: 'repeating-linear-gradient(to bottom, var(--rule) 0, var(--rule) 4px, transparent 4px, transparent 8px)',
                width: '1px', margin: '0 auto',
              }} />
              <MapChart mapWinRates={data.summary.map_win_rates} />
            </div>
          </div>
        )}

        <div style={{ marginBottom: '40px' }}>
          <ProLeaderboard />
        </div>
      </div>
    </>
  )
}