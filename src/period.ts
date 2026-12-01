import dayjs, { type Dayjs } from 'dayjs'

export const demoDay = dayjs('2026-11-23')
export type RangeValue = [Dayjs, Dayjs]

export const rangePresets: { label: string; value: RangeValue }[] = [
  { label: '今日', value: [demoDay, demoDay] },
  { label: '昨日', value: [demoDay.subtract(1, 'day'), demoDay.subtract(1, 'day')] },
  { label: '近 7 日', value: [demoDay.subtract(6, 'day'), demoDay] },
  { label: '本月', value: [demoDay.startOf('month'), demoDay] },
]

export function rangeLabel(range: RangeValue) {
  const hit = rangePresets.find((item) => item.value[0].isSame(range[0], 'day') && item.value[1].isSame(range[1], 'day'))
  return hit?.label ?? `${range[0].format('YYYY-MM-DD')} 至 ${range[1].format('YYYY-MM-DD')}`
}

export function periodKey(range: RangeValue): 'today' | 'yesterday' | 'week' | 'month' {
  const days = range[1].startOf('day').diff(range[0].startOf('day'), 'day') + 1
  if (days <= 1) return range[0].isSame(demoDay.subtract(1, 'day'), 'day') ? 'yesterday' : 'today'
  if (days <= 7) return 'week'
  return 'month'
}
