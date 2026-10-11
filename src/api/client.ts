import axios from 'axios'
import type { PlayerResponse, ProLeaderboardPlayer } from '../types/api'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

const client = axios.create({
    baseURL: BASE_URL,
    timeout: 15000,
})

export async function fetchPlayer(
    gameName: string,
    tagLine: string
): Promise<PlayerResponse> {
    const { data } = await client.get<PlayerResponse>(
        `/player/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`
    )
    return data
}

export async function fetchProLeaderboard(): Promise<ProLeaderboardPlayer[]> {
    const { data } = await axios.get<ProLeaderboardPlayer[]>(
        `${import.meta.env.BASE_URL}pro-leaderboard.json`
    )
    return data
}