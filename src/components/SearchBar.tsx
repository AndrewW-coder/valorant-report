import { useState } from 'react'

interface SearchBarProps {
    onSearch: (gameName: string, tagLine: string) => void
    loading: boolean
    error: string | null
}

export function SearchBar({ onSearch, loading, error }: SearchBarProps) {
    const [gameName, setGameName] = useState('')
    const [tagLine, setTagLine] = useState('')

    function handleSearch() {
        if (gameName.trim() && tagLine.trim()) {
            onSearch(gameName.trim(), tagLine.trim())
        }
    }

    function handleKeyDown(e: React.KeyboardEvent) {
        if (e.key === 'Enter') handleSearch()
    }

    return (
        <div style={{ marginBottom: '40px' }}>
            <div style={{
                fontFamily: 'var(--mono)', fontSize: '8px',
                letterSpacing: '3px', color: 'var(--accent)',
                textTransform: 'uppercase', marginBottom: '6px',
                display: 'inline-block', border: '1px solid var(--accent)',
                padding: '2px 8px', opacity: 0.75,
                transform: 'rotate(-0.8deg)',
            }}>
                Intelligence Bureau — Player Registry
            </div>

            <div style={{
                position: 'relative', background: 'var(--aged)',
                padding: '30px 34px 28px',
                transform: 'rotate(-0.4deg)',
                boxShadow: '4px 5px 0 rgba(26,16,8,0.08), -1px 2px 0 rgba(26,16,8,0.04)',
                borderTop: '3px solid var(--ink)',
            }}>
                {/* Margin note */}
                <div style={{
                    position: 'absolute', top: '-38px', right: '10px',
                    fontFamily: 'Caveat, cursive', fontSize: '15px',
                    color: 'var(--accent)', opacity: 0.65,
                    transform: 'rotate(-4deg)', pointerEvents: 'none',
                    lineHeight: 1.3,
                }}>
                    look up<br />your guy →
                </div>

                <div style={{
                    fontFamily: 'var(--disp)', fontSize: '28px',
                    fontWeight: 900, fontStyle: 'italic',
                    color: 'var(--ink)', borderBottom: '2px solid var(--ink)',
                    paddingBottom: '8px', marginBottom: '6px',
                }}>
                    Field Correspondent Lookup
                </div>

                <div style={{
                    fontFamily: 'var(--body-font)', fontStyle: 'italic',
                    fontSize: '13px', color: 'var(--rule)', marginBottom: '20px',
                }}>
                    Enter a Riot ID to retrieve the operative's full combat dossier.
                </div>

                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    {/* Name input */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', flex: 2, minWidth: '200px' }}>
                        <label style={{
                            fontFamily: 'var(--mono)', fontSize: '9px',
                            letterSpacing: '2px', color: 'var(--rule)', textTransform: 'uppercase',
                        }}>
                            Agent Designation (Riot Name)
                        </label>
                        <input
                            type="text"
                            value={gameName}
                            onChange={e => setGameName(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="bananabrigade"
                            style={{
                                background: 'var(--parchment)',
                                border: 'none', borderBottom: '2px solid var(--ink)',
                                padding: '8px 4px', lineHeight: 1.6,
                                fontFamily: 'var(--mono)', fontSize: '13px',
                                color: 'var(--ink)', outline: 'none',
                                borderRadius: 0, width: '100%',
                            }}
                        />
                    </div>

                    {/* Tag input */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', flex: 1, minWidth: '130px' }}>
                        <label style={{
                            fontFamily: 'var(--mono)', fontSize: '9px',
                            letterSpacing: '2px', color: 'var(--rule)', textTransform: 'uppercase',
                        }}>
                            Regiment Tag
                        </label>
                        <input
                            type="text"
                            value={tagLine}
                            onChange={e => setTagLine(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="banan"
                            style={{
                                background: 'var(--parchment)',
                                border: 'none', borderBottom: '2px solid var(--ink)',
                                padding: '8px 4px', lineHeight: 1.6,
                                fontFamily: 'var(--mono)', fontSize: '13px',
                                color: 'var(--ink)', outline: 'none',
                                borderRadius: 0, width: '100%',
                            }}
                        />
                    </div>

                    <button
                        onClick={handleSearch}
                        disabled={loading}
                        style={{
                            padding: '9px 26px',
                            background: loading ? 'var(--rule)' : 'var(--ink)',
                            color: 'var(--parchment)', border: 'none', borderRadius: 0,
                            fontFamily: 'var(--mono)', fontSize: '11px',
                            fontWeight: 700, letterSpacing: '2.5px',
                            textTransform: 'uppercase', cursor: loading ? 'not-allowed' : 'pointer',
                            alignSelf: 'flex-end', marginBottom: '1px',
                            transition: 'background 0.15s',
                        }}
                    >
                        {loading ? '— Dispatching… —' : '— Dispatch —'}
                    </button>
                </div>

                {error && (
                    <div style={{
                        fontFamily: 'var(--mono)', fontSize: '11px',
                        color: 'var(--accent)', marginTop: '10px', letterSpacing: '1px',
                    }}>
                        {error}
                    </div>
                )}
            </div>
        </div>
    )
}