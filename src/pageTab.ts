import { useSearchParams } from 'react-router-dom'

export function usePageTab(fallback: string) {
  const [params, setParams] = useSearchParams()
  const raw = params.get('tab')
  const tab = raw || fallback
  function setTab(next: string) {
    const copy = new URLSearchParams(params)
    copy.set('tab', next)
    setParams(copy, { replace: true })
  }
  return [tab, setTab] as const
}
