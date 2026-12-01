import { sports, type SportName } from './events'

export type MenuKey =
  | 'home'
  | 'sport'
  | 'hot'
  | SportName
  | 'live'
  | 'fun'
  | 'dealer'
  | 'esport'
  | 'board'
  | 'lotto'
  | 'electronic'
  | 'slot'
  | 'jackpot'
  | 'betRecord'
  | 'support'
  | 'promo'
  | 'mine'
  | 'deposit'
  | 'withdraw'
  | 'vip'
  | 'fundRecord'

export interface MenuItem {
  key: MenuKey
  label: string
  group?: string
}

export const menu: MenuItem[] = [
  { key: 'home', label: '首頁' },
  { key: 'sport', label: '體育', group: '體育' },
  { key: 'hot', label: '熱門', group: '體育' },
  ...sports.map((name) => ({ key: name, label: name, group: '體育' })),
  { key: 'live', label: '直播', group: '體育' },
  { key: 'fun', label: '娛樂', group: '娛樂' },
  { key: 'dealer', label: '真人', group: '娛樂' },
  { key: 'esport', label: '電競', group: '娛樂' },
  { key: 'board', label: '棋牌', group: '娛樂' },
  { key: 'lotto', label: '彩票', group: '娛樂' },
  { key: 'electronic', label: '電子', group: '電子' },
  { key: 'slot', label: '老虎機', group: '電子' },
  { key: 'jackpot', label: '獎池', group: '電子' },
  { key: 'betRecord', label: '記錄' },
  { key: 'support', label: '客服' },
  { key: 'promo', label: '優惠活動' },
  { key: 'mine', label: '我的' },
  { key: 'deposit', label: '充值' },
  { key: 'withdraw', label: '提現' },
  { key: 'vip', label: 'VIP' },
  { key: 'fundRecord', label: '記錄' },
]

export const sportMenuKeys = new Set<MenuKey>(['home', 'sport', 'hot', ...sports])

export function isSportMenu(key: MenuKey) {
  return sportMenuKeys.has(key)
}
