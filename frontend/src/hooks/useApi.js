import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import api from '../api/axios'

export function useApi(url, { immediate = true, errorMsg = "Ma'lumot yuklanmadi" } = {}) {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(immediate)
  const [error, setError]     = useState(null)

  const fetch = useCallback(() => {
    if (!url) return
    setLoading(true)
    setError(null)
    api.get(url)
      .then(r => setData(r.data))
      .catch(err => {
        setError(err)
        toast.error(errorMsg)
      })
      .finally(() => setLoading(false))
  }, [url])

  useEffect(() => { if (immediate) fetch() }, [fetch, immediate])

  return { data, loading, error, refetch: fetch }
}

// POST/PUT/DELETE uchun
export function useAction() {
  const [loading, setLoading] = useState(false)

  const run = useCallback(async (fn, { success = "Saqlandi!", error = "Xatolik yuz berdi" } = {}) => {
    setLoading(true)
    try {
      const result = await fn()
      toast.success(success)
      return result
    } catch (err) {
      const msg = err?.response?.data
        ? Object.values(err.response.data).flat().join(' ')
        : error
      toast.error(msg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { loading, run }
}
