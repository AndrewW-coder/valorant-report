// Mirrors MatchStats in main.py
export interface MatchStats {
    match_id: string | null
    map: string | null
    mode: string | null
    agent: string | null
    kills: number
    deaths: number
    assists: number
    kd_ratio: number
    hs_pct: number
    damage: number
    rounds_played: number
    damage_per_round: number
    won: boolean
}

// Mirrors SummaryStats in main.py
export interface SummaryStats {
    total_matches: number
    win_rate: number
    avg_kd: number
    avg_hs_pct: number
    avg_damage_per_round: number
    agent_win_rates: Record<string, number>
    map_win_rates: Record<string, number>
}

// Mirrors PlayerResponse in main.py
export interface PlayerResponse {
    player: string
    summary: SummaryStats
    matches: MatchStats[]
}

export interface ProLeaderboardPlayer {
    player_id: number
    player_name: string
    games_played: number
    total_kills: number
    total_deaths: number
    kd_ratio: number | null
    kills_per_game: number
}