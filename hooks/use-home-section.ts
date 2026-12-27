"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import api from "@/lib/api"
import type { ApiResponse } from "@/store/types"

interface HomeSectionState<T> {
  data: T[] | null
  loading: boolean
  error: boolean
  waking: boolean
  retry: () => void
}

export function useHomeSection<T>(endpoint: string): HomeSectionState<T> {
  const [data, setData] = useState<T[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [waking, setWaking] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    let active = true
    const wakeTimer = window.setTimeout(() => {
      if (active) setWaking(true)
    }, 3000)

    setLoading(true)
    setError(false)
    setWaking(false)

    api.get<ApiResponse<T>>(endpoint, { signal: controller.signal })
      .then(({ data: response }) => {
        if (active) setData(response.results ?? [])
      })
      .catch((requestError: unknown) => {
        if (active && !axios.isCancel(requestError)) {
          setData(null)
          setError(true)
        }
      })
      .finally(() => {
        window.clearTimeout(wakeTimer)
        if (active) {
          setLoading(false)
          setWaking(false)
        }
      })

    return () => {
      active = false
      window.clearTimeout(wakeTimer)
      controller.abort()
    }
  }, [endpoint, attempt])

  return {
    data,
    loading,
    error,
    waking,
    retry: () => setAttempt((current) => current + 1),
  }
}
