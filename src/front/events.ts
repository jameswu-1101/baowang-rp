export type SportName = '足球' | '籃球' | '網球' | '乒乓球' | '電子競技' | '電競體育' | '羽毛球' | '棒球'
export type Board = 'live' | 'today' | 'early' | 'outright'

export interface Fixture {
  id: string
  sport: SportName
  league: string
  board: Exclude<Board, 'outright'>
  start: string
  minute?: string
  home: string
  away: string
  score?: string
  handicap: { line: string; home: number; away: number }
  total: { line: string; over: number; under: number }
  money: { home: number; draw?: number; away: number }
  hot?: boolean
}

export interface Outright {
  id: string
  sport: SportName
  league: string
  title: string
  options: { id: string; name: string; price: number }[]
}

export const sports: SportName[] = ['足球', '籃球', '網球', '乒乓球', '電子競技', '電競體育', '羽毛球', '棒球']

export const boards: { key: Board; label: string }[] = [
  { key: 'live', label: '滾球' },
  { key: 'today', label: '今日' },
  { key: 'early', label: '早盤' },
  { key: 'outright', label: '冠軍' },
]

export const fixtures: Fixture[] = [
  {
    id: 'F1', sport: '足球', league: '英超', board: 'live', start: '21:05', minute: '67\'',
    home: '曼城', away: '阿森納', score: '1 - 1',
    handicap: { line: '-0.5', home: 1.92, away: 1.90 },
    total: { line: '2.5', over: 1.84, under: 1.98 },
    money: { home: 2.05, draw: 3.30, away: 3.55 },
    hot: true,
  },
  {
    id: 'F2', sport: '足球', league: '西甲', board: 'live', start: '20:40', minute: '34\'',
    home: '皇馬', away: '巴薩', score: '0 - 0',
    handicap: { line: '-0/0.5', home: 1.88, away: 1.94 },
    total: { line: '2.5/3', over: 1.91, under: 1.91 },
    money: { home: 2.20, draw: 3.40, away: 3.10 },
  },
  {
    id: 'F3', sport: '籃球', league: 'NBA', board: 'live', start: '09:10', minute: 'Q3 04:12',
    home: '湖人', away: '塞爾提克', score: '78 - 81',
    handicap: { line: '+3.5', home: 1.90, away: 1.90 },
    total: { line: '224.5', over: 1.87, under: 1.93 },
    money: { home: 1.95, away: 1.85 },
    hot: true,
  },
  {
    id: 'F4', sport: '足球', league: '英超', board: 'today', start: '23:30',
    home: '利物浦', away: '切爾西',
    handicap: { line: '-0.5/1', home: 1.96, away: 1.86 },
    total: { line: '2.5/3', over: 1.83, under: 1.99 },
    money: { home: 1.72, draw: 3.80, away: 4.40 },
  },
  {
    id: 'F5', sport: '足球', league: '德甲', board: 'today', start: '22:30',
    home: '拜仁', away: '多特蒙德',
    handicap: { line: '-1', home: 1.91, away: 1.91 },
    total: { line: '3', over: 1.88, under: 1.94 },
    money: { home: 1.55, draw: 4.20, away: 5.10 },
  },
  {
    id: 'F6', sport: '足球', league: '義甲', board: 'today', start: '03:45',
    home: '國米', away: '尤文',
    handicap: { line: '-0.5', home: 1.85, away: 1.97 },
    total: { line: '2/2.5', over: 1.90, under: 1.92 },
    money: { home: 1.98, draw: 3.25, away: 3.90 },
  },
  {
    id: 'F7', sport: '籃球', league: 'NBA', board: 'today', start: '08:00',
    home: '勇士', away: '獨行俠',
    handicap: { line: '-4.5', home: 1.91, away: 1.89 },
    total: { line: '228.5', over: 1.90, under: 1.90 },
    money: { home: 1.62, away: 2.28 },
  },
  {
    id: 'F8', sport: '網球', league: 'ATP 年終賽', board: 'today', start: '20:00',
    home: '辛納', away: '阿爾卡拉斯',
    handicap: { line: '-3.5', home: 1.86, away: 1.94 },
    total: { line: '22.5', over: 1.88, under: 1.92 },
    money: { home: 1.74, away: 2.08 },
  },
  {
    id: 'F9', sport: '電子競技', league: 'LCK', board: 'today', start: '17:00', hot: true,
    home: 'T1', away: 'Gen.G',
    handicap: { line: '-1.5', home: 1.93, away: 1.87 },
    total: { line: '2.5', over: 1.80, under: 2.00 },
    money: { home: 1.68, away: 2.15 },
  },
  {
    id: 'F10', sport: '足球', league: '歐冠', board: 'early', start: '11/28 04:00',
    home: '巴黎', away: '拜仁',
    handicap: { line: '0', home: 1.94, away: 1.88 },
    total: { line: '2.5/3', over: 1.86, under: 1.96 },
    money: { home: 2.45, draw: 3.40, away: 2.70 },
  },
  {
    id: 'F11', sport: '籃球', league: 'NBA', board: 'early', start: '11/28 09:30',
    home: '金塊', away: '雷霆',
    handicap: { line: '+2.5', home: 1.90, away: 1.90 },
    total: { line: '226.5', over: 1.89, under: 1.91 },
    money: { home: 2.10, away: 1.74 },
  },
  {
    id: 'F12', sport: '電子競技', league: 'LPL', board: 'early', start: '11/29 17:00',
    home: 'BLG', away: 'JDG',
    handicap: { line: '-1.5', home: 2.05, away: 1.75 },
    total: { line: '2.5', over: 1.78, under: 2.02 },
    money: { home: 1.82, away: 1.98 },
  },
  {
    id: 'F13', sport: '乒乓球', league: 'TT 精英系列賽', board: 'live', start: '10:20', minute: '第5局',
    home: '林昀儒', away: '樊振東', score: '2 - 2',
    handicap: { line: '-2.5', home: 1.84, away: 1.96 },
    total: { line: '5.5', over: 1.90, under: 1.90 },
    money: { home: 1.76, away: 2.05 },
    hot: true,
  },
  {
    id: 'F14', sport: '乒乓球', league: 'WTT', board: 'today', start: '19:00',
    home: '陳夢', away: '孫穎莎',
    handicap: { line: '+1.5', home: 1.88, away: 1.92 },
    total: { line: '4.5', over: 1.86, under: 1.94 },
    money: { home: 2.15, away: 1.68 },
  },
  {
    id: 'F15', sport: '電競體育', league: '電競英超', board: 'today', start: '21:00',
    home: '電競曼城', away: '電競利物浦',
    handicap: { line: '-0.5', home: 1.90, away: 1.90 },
    total: { line: '2.5', over: 1.85, under: 1.95 },
    money: { home: 1.80, draw: 3.60, away: 3.90 },
  },
  {
    id: 'F16', sport: '電競體育', league: '電競 NBA', board: 'early', start: '11/28 20:00',
    home: '電競湖人', away: '電競勇士',
    handicap: { line: '+4.5', home: 1.91, away: 1.89 },
    total: { line: '220.5', over: 1.88, under: 1.92 },
    money: { home: 2.05, away: 1.75 },
  },
  {
    id: 'F17', sport: '羽毛球', league: 'BWF 超級系列', board: 'today', start: '15:30',
    home: '戴資穎', away: '安洗瑩',
    handicap: { line: '-3.5', home: 1.87, away: 1.93 },
    total: { line: '21.5', over: 1.90, under: 1.90 },
    money: { home: 1.70, away: 2.10 },
  },
  {
    id: 'F18', sport: '棒球', league: 'MLB', board: 'today', start: '08:40',
    home: '道奇', away: '洋基',
    handicap: { line: '-1.5', home: 1.94, away: 1.86 },
    total: { line: '8.5', over: 1.90, under: 1.90 },
    money: { home: 1.66, away: 2.20 },
  },
  {
    id: 'F19', sport: '足球', league: '法甲', board: 'today', start: '03:00',
    home: '巴黎', away: '馬賽',
    handicap: { line: '-1', home: 1.90, away: 1.92 },
    total: { line: '2.5/3', over: 1.84, under: 1.98 },
    money: { home: 1.48, draw: 4.40, away: 5.60 },
    hot: true,
  },
  {
    id: 'F20', sport: '足球', league: '英超', board: 'early', start: '11/29 22:00',
    home: '熱刺', away: '紐卡',
    handicap: { line: '-0.5', home: 1.88, away: 1.94 },
    total: { line: '2.5', over: 1.91, under: 1.91 },
    money: { home: 1.86, draw: 3.50, away: 4.00 },
  },
  {
    id: 'F21', sport: '籃球', league: 'CBA', board: 'today', start: '19:35',
    home: '廣東', away: '遼寧',
    handicap: { line: '-2.5', home: 1.90, away: 1.90 },
    total: { line: '198.5', over: 1.87, under: 1.93 },
    money: { home: 1.72, away: 2.08 },
  },
  {
    id: 'F22', sport: '網球', league: 'ATP', board: 'early', start: '11/28 18:00',
    home: '茲維列夫', away: '梅德韋傑夫',
    handicap: { line: '+2.5', home: 1.91, away: 1.89 },
    total: { line: '22.5', over: 1.86, under: 1.94 },
    money: { home: 2.20, away: 1.66 },
  },
  {
    id: 'F23', sport: '棒球', league: 'NPB', board: 'today', start: '18:00',
    home: '讀賣', away: '阪神',
    handicap: { line: '-1.5', home: 2.05, away: 1.78 },
    total: { line: '7.5', over: 1.90, under: 1.90 },
    money: { home: 1.70, away: 2.12 },
  },
  {
    id: 'F24', sport: '羽毛球', league: 'BWF', board: 'live', start: '10:00', minute: '第二局',
    home: '桃田賢斗', away: '安賽龍', score: '1 - 0',
    handicap: { line: '+1.5', home: 1.88, away: 1.92 },
    total: { line: '2.5', over: 1.84, under: 1.96 },
    money: { home: 2.30, away: 1.60 },
  },
  {
    id: 'F25', sport: '乒乓球', league: 'WTT', board: 'early', start: '11/28 14:00',
    home: '張本智和', away: '樊振東',
    handicap: { line: '+3.5', home: 1.90, away: 1.90 },
    total: { line: '5.5', over: 1.87, under: 1.93 },
    money: { home: 2.40, away: 1.55 },
  },
  {
    id: 'F26', sport: '電子競技', league: 'LPL', board: 'today', start: '19:00',
    home: 'TES', away: 'WBG',
    handicap: { line: '-1.5', home: 1.96, away: 1.84 },
    total: { line: '2.5', over: 1.82, under: 1.98 },
    money: { home: 1.74, away: 2.06 },
    hot: true,
  },
]

export const outrights: Outright[] = [
  {
    id: 'O1', sport: '足球', league: '英超', title: '英超冠軍',
    options: [
      { id: 'O1a', name: '曼城', price: 2.10 },
      { id: 'O1b', name: '阿森納', price: 3.40 },
      { id: 'O1c', name: '利物浦', price: 4.20 },
    ],
  },
  {
    id: 'O2', sport: '籃球', league: 'NBA', title: 'NBA 總冠軍',
    options: [
      { id: 'O2a', name: '塞爾提克', price: 3.60 },
      { id: 'O2b', name: '金塊', price: 5.20 },
      { id: 'O2c', name: '雷霆', price: 6.50 },
    ],
  },
  {
    id: 'O3', sport: '電子競技', league: '全球總決賽', title: '英雄聯盟世界賽冠軍',
    options: [
      { id: 'O3a', name: 'T1', price: 3.10 },
      { id: 'O3b', name: 'Gen.G', price: 4.40 },
      { id: 'O3c', name: 'BLG', price: 5.80 },
    ],
  },
]

export interface SlipItem {
  key: string
  match: string
  pick: string
  price: number
}
