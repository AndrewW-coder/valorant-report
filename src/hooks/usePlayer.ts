import { useState } from 'react'
import axios from 'axios'
import { fetchPlayer } from '../api/client'
import type { PlayerResponse } from '../types/api'

// The shape of what our hook returns
interface UsePlayerResult {
    data: PlayerResponse | null
    loading: boolean
    error: string | null
    search: (gameName: string, tagLine: string) => Promise<void>
}

export function usePlayer(): UsePlayerResult {
    const [data, setData] = useState<PlayerResponse | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function search(gameName: string, tagLine: string) {
        setLoading(true)
        setError(null)
        setData(null)

        try {
            const result = await fetchPlayer(gameName, tagLine)
            setData(result)
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response?.data?.detail) {
                setError(err.response.data.detail)
            } else {
                setError('Correspondent unreachable — check your connection.')
            }
        } finally {
            setLoading(false)
        }
    }

    return { data, loading, error, search }
}