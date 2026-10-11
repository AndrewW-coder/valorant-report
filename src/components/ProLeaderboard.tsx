import { useEffect, useState } from 'react'
import { fetchProLeaderboard } from '../api/client'
import type { ProLeaderboardPlayer } from '../types/api'

export function ProLeaderboard() {
    const [players, setPlayers] = useState<ProLeaderboardPlayer[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let active = true

        async function load() {
            try {
                const data = await fetchProLeaderboard()
                if (active) setPlayers(data)
            } catch {
                if (active) setError('Unable to load the pro leaderboard.')
            } finally {
                if (active) setLoading(false)
            }
        }

        load()
        return () => { active = false }
    }, [])

    if (loading) return <p>Loading pro leaderboard…</p>
    if (error) return <p role="alert">{error}</p>

    return (
        <section>
            <h2>Pro Player Leaderboard</h2>
            <p>
                Top 10 by kills per map · Minimum 100 recorded maps ·
                Completed matches, excluding showmatches
            </p>
            <p style={{ fontSize: '12px', color: 'var(--rule)' }}>
                Available records span March 8, 2021–October 4, 2026 (UTC).
                Maps count only records with both kills and deaths.
                This dataset may not include every VCT match.
            </p>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', textAlign: 'left' }}>
                    <thead>
                        <tr>
                            <th scope="col">Rank</th>
                            <th scope="col">Player</th>
                            <th scope="col">Maps</th>
                            <th scope="col">K/D</th>
                            <th scope="col">Kills / map</th>
                        </tr>
                    </thead>
                    <tbody>
                        {players.map((player, index) => (
                            <tr key={player.player_id}>
                                <td>{index + 1}</td>
                                <td>{player.player_name}</td>
                                <td>{player.games_played}</td>
                                <td>{player.kd_ratio?.toFixed(2) ?? '—'}</td>
                                <td>{player.kills_per_game.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}