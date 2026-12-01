export const dealerTabs = ['全部', '優選', '好路', '百家樂', '龍虎', '輪盤', '骰寶', '幸運輪'] as const
export const dealerSpeeds = ['全部', '經典', '極速'] as const

export interface DealerTable {
  id: string
  name: string
  game: (typeof dealerTabs)[number]
  speed: '經典' | '極速'
  players: number
  road: string
  bets: { label: string; price: number }[]
}

export const dealerTables: DealerTable[] = [
  { id: 'D1', name: '曜博百家樂 01', game: '百家樂', speed: '經典', players: 186, road: 'BBPBBTPBBPBTBB', bets: [{ label: '莊', price: 1.95 }, { label: '閒', price: 1.95 }, { label: '和', price: 8 }] },
  { id: 'D2', name: '曜博百家樂 08', game: '百家樂', speed: '極速', players: 242, road: 'PPPBTBBPPBBTPP', bets: [{ label: '莊', price: 1.95 }, { label: '閒', price: 1.95 }, { label: '和', price: 8 }] },
  { id: 'D3', name: '曜博百家樂 12', game: '好路', speed: '經典', players: 97, road: 'BBBBBBPPPBBBBP', bets: [{ label: '莊', price: 1.95 }, { label: '閒', price: 1.95 }, { label: '和', price: 8 }] },
  { id: 'D4', name: '曜博百家樂 19', game: '優選', speed: '極速', players: 310, road: 'BPBPBPBBTPBPBP', bets: [{ label: '莊', price: 1.95 }, { label: '閒', price: 1.95 }, { label: '和', price: 8 }] },
  { id: 'D5', name: '曜博龍虎 03', game: '龍虎', speed: '經典', players: 74, road: 'DDTDDTTDDDTD', bets: [{ label: '龍', price: 1.96 }, { label: '虎', price: 1.96 }, { label: '和', price: 8 }] },
  { id: 'D6', name: '曜博龍虎 07', game: '龍虎', speed: '極速', players: 121, road: 'TTDDTTDDDTTD', bets: [{ label: '龍', price: 1.96 }, { label: '虎', price: 1.96 }, { label: '和', price: 8 }] },
  { id: 'D7', name: '曜博輪盤 02', game: '輪盤', speed: '經典', players: 58, road: 'RRBRRBBRRRBB', bets: [{ label: '紅', price: 1.98 }, { label: '黑', price: 1.98 }, { label: '單', price: 1.98 }] },
  { id: 'D8', name: '曜博骰寶 04', game: '骰寶', speed: '極速', players: 83, road: 'BBSBBSSBBSBB', bets: [{ label: '大', price: 1.96 }, { label: '小', price: 1.96 }, { label: '單', price: 1.96 }] },
  { id: 'D9', name: '曜博幸運輪 01', game: '幸運輪', speed: '經典', players: 44, road: '112211122111', bets: [{ label: '1', price: 2 }, { label: '2', price: 3 }, { label: '5', price: 6 }] },
  { id: 'D10', name: '曜博百家樂 27', game: '優選', speed: '經典', players: 155, road: 'PBBBPPPBBBTBBB', bets: [{ label: '莊', price: 1.95 }, { label: '閒', price: 1.95 }, { label: '和', price: 8 }] },
  { id: 'D11', name: '曜博百家樂 04', game: '百家樂', speed: '經典', players: 41, road: 'BBPBBTPPBBBP', bets: [{ label: '莊', price: 1.95 }, { label: '閒', price: 1.95 }, { label: '和', price: 8 }] },
  { id: 'D12', name: '曜博百家樂 05', game: '百家樂', speed: '極速', players: 33, road: 'PPBBPPBBTPBB', bets: [{ label: '莊', price: 1.95 }, { label: '閒', price: 1.95 }, { label: '和', price: 8 }] },
  { id: 'D13', name: '曜博百家樂 06', game: '百家樂', speed: '經典', players: 27, road: 'BBBPPBTBBBPP', bets: [{ label: '莊', price: 1.95 }, { label: '閒', price: 1.95 }, { label: '和', price: 8 }] },
  { id: 'D14', name: '曜博百家樂 07', game: '百家樂', speed: '極速', players: 52, road: 'PBBPPBBPPBBT', bets: [{ label: '莊', price: 1.95 }, { label: '閒', price: 1.95 }, { label: '和', price: 8 }] },
  { id: 'D15', name: '曜博百家樂 09', game: '百家樂', speed: '經典', players: 18, road: 'BBTPPBBBPPBB', bets: [{ label: '莊', price: 1.95 }, { label: '閒', price: 1.95 }, { label: '和', price: 8 }] },
]

export const boardTabs = ['熱門', '捕魚', '麻將', '撲克', '牛牛', '百人', '其他'] as const
export const boardGames: { name: string; tab: (typeof boardTabs)[number]; online: number; note: string }[] = [
  { name: '曜博深海', tab: '捕魚', online: 326, note: '四人漁場' },
  { name: '曜博龍宮', tab: '捕魚', online: 188, note: '倍率漁場' },
  { name: '曜博金潮', tab: '捕魚', online: 142, note: '新手漁場' },
  { name: '曜博二人麻將', tab: '麻將', online: 96, note: '二人速開' },
  { name: '曜博血流', tab: '麻將', online: 210, note: '四人血流' },
  { name: '曜博二八槓', tab: '麻將', online: 64, note: '經典牌型' },
  { name: '曜博德州', tab: '撲克', online: 154, note: '6 人桌 · 盲注 10/20' },
  { name: '曜博炸金花', tab: '撲克', online: 276, note: '看三張' },
  { name: '曜博二十點', tab: '撲克', online: 88, note: '莊家 17 點停牌' },
  { name: '曜博十三水', tab: '撲克', online: 73, note: '三人成局' },
  { name: '曜博搶莊牛', tab: '牛牛', online: 301, note: '搶莊' },
  { name: '曜博通比牛', tab: '牛牛', online: 119, note: '通比' },
  { name: '曜博百人牛', tab: '百人', online: 240, note: '百人共注' },
  { name: '曜博紅黑', tab: '百人', online: 167, note: '紅黑大戰' },
  { name: '曜博魚蝦蟹', tab: '百人', online: 91, note: '三顆骰' },
  { name: '曜博森林', tab: '其他', online: 55, note: '動物轉盤' },
]

const lottoImg = (file: string) => `https://gw-lottery-game.8xdfd3t6f.com/assets/${file}`

export const lottoCategories = ['熱門', '時時彩', '越南北部', '越南中部', '越南南部', 'MEGA', '彩票規則'] as const
export const lottoViews = ['彩票大廳', '投注記錄', '開獎歷史'] as const
export const lottoGames: { name: string; groups: string[]; prize: string; winners: string; src: string; issue: string; balls: string[] }[] = [
  { name: '北越分分彩', groups: ['熱門', '時時彩', '越南北部'], prize: '984,116,000', winners: '624', src: lottoImg('privnvnffc.2a129d40.png'), issue: '20261127086', balls: ['3', '8', '1', '6', '9'] },
  { name: '中越分分彩', groups: ['熱門', '時時彩', '越南中部'], prize: '294,000,000', winners: '204', src: lottoImg('privmvnffc.30b36b4d.png'), issue: '20261127086', balls: ['2', '7', '4', '0', '5'] },
  { name: '越南分分彩', groups: ['熱門', '時時彩'], prize: '981,683,370', winners: '1107', src: lottoImg('privvnffc.1cfaff87.png'), issue: '20261127085', balls: ['9', '1', '6', '3', '8'] },
  { name: '北越5分彩', groups: ['熱門', '時時彩', '越南北部'], prize: '196,000,000', winners: '153', src: lottoImg('privnvnwfc.e366ae9c.png'), issue: '20261127017', balls: ['4', '2', '8', '1', '7'] },
  { name: '中越5分彩', groups: ['熱門', '時時彩', '越南中部'], prize: '490,000,000', winners: '201', src: lottoImg('privmvnwfc.e0c62cc2.png'), issue: '20261127017', balls: ['6', '0', '3', '9', '2'] },
  { name: '南越5分彩', groups: ['熱門', '時時彩', '越南南部'], prize: '117,600,000', winners: '270', src: lottoImg('privsvnwfc.d940f1a3.png'), issue: '20261127017', balls: ['1', '5', '8', '4', '0'] },
  { name: '南越分分彩', groups: ['熱門', '時時彩', '越南南部'], prize: '341,500,000', winners: '546', src: lottoImg('privsvnffc.85cad33f.png'), issue: '20261127086', balls: ['7', '2', '9', '5', '1'] },
  { name: '越南五分彩', groups: ['熱門', '時時彩'], prize: '980,000,000', winners: '252', src: lottoImg('privvnwfc.9201678a.png'), issue: '20261127017', balls: ['8', '3', '0', '6', '4'] },
  { name: 'MEGA 5分', groups: ['熱門', 'MEGA'], prize: '70,000,000', winners: '297', src: lottoImg('privvnmega645wfc.025be4be.png'), issue: '20261127017', balls: ['5', '9', '2', '7', '3'] },
  { name: '極速MEGA', groups: ['熱門', 'MEGA'], prize: '550,000,000', winners: '300', src: lottoImg('privvnmega645ffc.9cad082f.png'), issue: '20261127086', balls: ['0', '6', '4', '8', '2'] },
  { name: '印尼分分彩', groups: ['熱門', '時時彩'], prize: '88,200,000', winners: '608', src: lottoImg('privynffc.8f475bd8.png'), issue: '20261127086', balls: ['2', '4', '7', '1', '6'] },
  { name: '印尼五分彩', groups: ['熱門', '時時彩'], prize: '1,408,778.75', winners: '627', src: lottoImg('privynwfc.c639fccd.png'), issue: '20261127017', balls: ['9', '5', '1', '3', '8'] },
  { name: 'MEGA 6/45', groups: ['熱門', 'MEGA'], prize: '70,000,000', winners: '588', src: lottoImg('vnmega645.701bf9c0.png'), issue: '2026142', balls: ['07', '12', '23', '31', '38', '44'] },
  { name: '泰國分分彩', groups: ['熱門', '時時彩'], prize: '8,267,280', winners: '324', src: lottoImg('privtlffc.ad057909.png'), issue: '20261127086', balls: ['4', '1', '8', '0', '6'] },
  { name: '泰國五分彩', groups: ['熱門', '時時彩'], prize: '1,750,280', winners: '327', src: lottoImg('privtlwfc.d23ee6c5.png'), issue: '20261127017', balls: ['3', '7', '2', '5', '9'] },
  { name: '廣南', groups: ['熱門', '越南中部'], prize: '255,829,443.9', winners: '1624', src: lottoImg('vnqna.d7da0042.png'), issue: '20261127', balls: ['12', '28', '35', '41', '56', '63'] },
  { name: '平定', groups: ['熱門', '越南中部'], prize: '486,967,082', winners: '3068', src: lottoImg('vnbd.a3ff41ac.png'), issue: '20261127', balls: ['05', '19', '27', '44', '58', '71'] },
  { name: '薄遼', groups: ['熱門', '越南南部'], prize: '869,100,818.82', winners: '6840', src: lottoImg('vnbl.7145174b.png'), issue: '20261127', balls: ['08', '16', '33', '47', '62', '80'] },
  { name: '安江', groups: ['熱門', '越南南部'], prize: '732,149,433.73', winners: '6786', src: lottoImg('vnag.a16632e7.png'), issue: '20261127', balls: ['03', '21', '36', '49', '67', '74'] },
  { name: '平順', groups: ['熱門', '越南南部'], prize: '533,443,016', winners: '4898', src: lottoImg('vnbth.034e0b67.png'), issue: '20261127', balls: ['11', '24', '39', '52', '66', '78'] },
]

export const lottoRecords = [
  { game: '北越分分彩', issue: '20261127085', pick: '總和 大', amount: '¥20', status: '未開獎' },
  { game: '極速MEGA', issue: '20261127084', pick: '第一球 8', amount: '¥10', status: '未中獎' },
]

export const slotVendors = ['曜博', '雲機', '星轉', '方彩', '海潮'] as const
export const slotHomeTabs = ['主頁', '優惠', '推薦', '最受歡迎', '新遊戲', '熱賠率', '冷賠率', '最高回報'] as const
export type SlotGroup = Exclude<(typeof slotHomeTabs)[number], '主頁'>
export const slotGames: { name: string; vendor: (typeof slotVendors)[number]; groups: SlotGroup[]; plays?: string; rate?: string; fresh?: boolean; pool?: string }[] = [
  { name: '曜博王牌', vendor: '曜博', groups: ['優惠', '推薦', '最受歡迎'], plays: '1280', rate: '96.6%', pool: '¥1,280,000' },
  { name: '曜博金潮', vendor: '雲機', groups: ['優惠', '最受歡迎'], plays: '960', rate: '96.2%', pool: '¥860,400' },
  { name: '曜博寶石', vendor: '星轉', groups: ['優惠', '熱賠率'], rate: '96.4%', pool: '¥2,104,000' },
  { name: '曜博古城', vendor: '方彩', groups: ['優惠', '推薦'], plays: '540', rate: '95.8%', pool: '¥640,800' },
  { name: '曜博祥獅', vendor: '海潮', groups: ['推薦', '最受歡迎'], plays: '880', rate: '96.0%', pool: '¥430,200' },
  { name: '曜博百獸', vendor: '曜博', groups: ['推薦', '冷賠率'], rate: '95.9%', pool: '¥1,280,000' },
  { name: '曜博尋寶', vendor: '雲機', groups: ['推薦', '最受歡迎', '最高回報'], plays: '1520', rate: '97.1%', pool: '¥860,400' },
  { name: '曜博水果', vendor: '星轉', groups: ['最受歡迎', '熱賠率'], plays: '734', rate: '95.8%', pool: '¥2,104,000' },
  { name: '曜博冰原', vendor: '方彩', groups: ['最受歡迎'], plays: '410', rate: '96.5%', pool: '¥640,800' },
  { name: '曜博夜市', vendor: '海潮', groups: ['新遊戲', '熱賠率'], fresh: true, rate: '96.1%', pool: '¥430,200' },
  { name: '曜博花燈', vendor: '曜博', groups: ['新遊戲'], fresh: true },
  { name: '曜博海神', vendor: '雲機', groups: ['新遊戲', '最高回報'], fresh: true, rate: '97.4%', pool: '¥860,400' },
  { name: '曜博金幣', vendor: '星轉', groups: ['熱賠率'], rate: '98.2%', pool: '¥2,104,000' },
  { name: '曜博荷塘', vendor: '方彩', groups: ['熱賠率', '冷賠率'], rate: '95.4%', pool: '¥640,800' },
  { name: '曜博深海', vendor: '海潮', groups: ['冷賠率', '推薦'], rate: '95.9%', pool: '¥430,200' },
  { name: '曜博星圖', vendor: '曜博', groups: ['最高回報', '最受歡迎'], plays: '660', rate: '97.8%', pool: '¥1,280,000' },
]

export const jackpotMeters = [
  { vendor: '曜博', amount: '¥1,280,000' },
  { vendor: '雲機', amount: '¥860,400' },
  { vendor: '星轉', amount: '¥2,104,000' },
  { vendor: '方彩', amount: '¥640,800' },
  { vendor: '海潮', amount: '¥430,200' },
] as const

export const jackpotWins = [
  { name: '曜**81', amount: '¥12,800', at: '11-23 18:20' },
  { name: '雲**16', amount: '¥3,240', at: '11-23 14:05' },
  { name: '星**09', amount: '¥860', at: '11-22 21:40' },
  { name: '方**27', amount: '¥6,500', at: '11-22 09:15' },
  { name: '海**44', amount: '¥1,120', at: '11-21 23:48' },
]

export const promoTabs = ['全部', '最受歡迎的', '體育賽事', '真人荷官', '老虎機', '電子競技', '棋牌遊戲', '捕魚遊戲', '其他'] as const
export const promos: { title: string; tab: (typeof promoTabs)[number]; hot?: boolean; period: string; rule: string }[] = [
  { title: '體育週週返水', tab: '體育賽事', hot: true, period: '每週一結算', rule: '有效投注按 VIP 返水比例試算，示意不會入帳。' },
  { title: '早盤加碼', tab: '體育賽事', period: '2026-11-01 至 2026-11-30', rule: '早盤注單達到流水後，可領示意加碼。' },
  { title: '真人連勝', tab: '真人荷官', hot: true, period: '每日 00:00 重置', rule: '同一桌連續贏 5 局，記一筆示意彩金。' },
  { title: '老虎機每日任務', tab: '老虎機', period: '每日', rule: '完成 20 次示意旋轉可領任務。' },
  { title: '電競連紅', tab: '電子競技', period: '每週', rule: '電競串關全中，記一筆示意加贈。' },
  { title: '棋牌新桌禮', tab: '棋牌遊戲', period: '長期', rule: '首次坐下示意牌桌可領。' },
  { title: '捕魚砲台升級', tab: '捕魚遊戲', period: '長期', rule: '累計示意消耗達標可升級砲台。' },
  { title: '好友同行', tab: '其他', hot: true, period: '長期', rule: '邀請碼 YB-HN-018，獎勵只做紀錄。' },
]

export const vipLevels = [
  { name: '普通', need: '0', rebate: '0%', daily: '5,000', birthday: '無', upgrade: '無' },
  { name: 'VIP1', need: '10,000', rebate: '0.20%', daily: '20,000', birthday: '18', upgrade: '88' },
  { name: 'VIP2', need: '50,000', rebate: '0.30%', daily: '50,000', birthday: '58', upgrade: '188' },
  { name: 'VIP3', need: '200,000', rebate: '0.40%', daily: '100,000', birthday: '128', upgrade: '388' },
  { name: 'VIP4', need: '800,000', rebate: '0.50%', daily: '200,000', birthday: '288', upgrade: '888' },
  { name: 'VIP5', need: '2,000,000', rebate: '0.60%', daily: '500,000', birthday: '688', upgrade: '1,888' },
]

export const supportFaqs = [
  { q: '充值多久會到帳？', a: '銀行轉帳（示意）與雲錢包（示意）在這份原型裡會立刻反映餘額。' },
  { q: '提現要流水嗎？', a: '示意規則是還有 ¥12,000 流水未完成，仍可送出申請。' },
  { q: '怎麼升 VIP？', a: '依累計有效投注。目前 VIP3，距離 VIP4 還差 ¥180,000。' },
  { q: '優惠會真的入帳嗎？', a: '不會。領取只留下示意紀錄。' },
]

export const liveChats = [
  '這場節奏很快。',
  '讓分目前還在。',
  '示意聊天，不會送到真實房間。',
  '比分以頁面上的數字為準。',
]

export const esportGames = ['英雄聯盟', '無畏契約', '王者榮耀', '反恐精英', '刀塔', '彩虹六號', '星海爭霸'] as const
export type EsportGame = (typeof esportGames)[number]
export const esportBoards = [
  { key: 'today', label: '今日' },
  { key: 'live', label: '滾球' },
  { key: 'stream', label: '直播' },
  { key: 'early', label: '早盤' },
  { key: 'parlay', label: '串場' },
  { key: 'outright', label: '冠軍' },
  { key: 'result', label: '賽果' },
] as const
export const esportMatches: {
  id: string
  game: EsportGame
  board: 'live' | 'today' | 'early'
  stream?: boolean
  format: string
  map: string
  league: string
  home: string
  away: string
  seriesHome: number
  seriesAway: number
  mapHome: number
  mapAway: number
  priceHome: number
  priceAway: number
  start: string
}[] = [
  { id: 'E1', game: '英雄聯盟', board: 'live', stream: true, format: 'BO3', map: '第1局', league: '曜博聯賽', home: '曙光', away: '星潮', seriesHome: 0, seriesAway: 0, mapHome: 6, mapAway: 4, priceHome: 1.68, priceAway: 2.15, start: '16:00' },
  { id: 'E2', game: '英雄聯盟', board: 'live', stream: true, format: 'BO3', map: '第2局', league: '雲賽', home: '北境', away: '赤潮', seriesHome: 1, seriesAway: 0, mapHome: 8, mapAway: 11, priceHome: 1.82, priceAway: 1.98, start: '16:40' },
  { id: 'E3', game: '無畏契約', board: 'live', stream: true, format: 'BO3', map: '第1局', league: '星杯', home: '夜梟', away: '破曉', seriesHome: 0, seriesAway: 0, mapHome: 7, mapAway: 5, priceHome: 1.58, priceAway: 2.23, start: '17:10' },
  { id: 'E4', game: '王者榮耀', board: 'today', format: 'BO7', map: '即將開賽', league: '曜博對抗賽', home: '長安', away: '金陵', seriesHome: 0, seriesAway: 0, mapHome: 0, mapAway: 0, priceHome: 1.74, priceAway: 2.06, start: '18:00' },
  { id: 'E5', game: '反恐精英', board: 'live', format: 'BO3', map: '第2局', league: '霜風聯賽', home: '霜刃', away: '烈風', seriesHome: 1, seriesAway: 0, mapHome: 9, mapAway: 6, priceHome: 1.26, priceAway: 3.35, start: '15:20' },
  { id: 'E6', game: '反恐精英', board: 'today', format: 'BO3', map: '即將開賽', league: '港灣系列', home: '沙丘', away: '港灣', seriesHome: 0, seriesAway: 0, mapHome: 0, mapAway: 0, priceHome: 1.91, priceAway: 1.89, start: '20:30' },
  { id: 'E7', game: '刀塔', board: 'live', stream: true, format: 'BO3', map: '第2局', league: '月潮聯賽', home: '月潮', away: '古樹', seriesHome: 1, seriesAway: 0, mapHome: 12, mapAway: 8, priceHome: 1.7, priceAway: 2.12, start: '14:50' },
  { id: 'E8', game: '刀塔', board: 'early', format: 'BO3', map: '即將開賽', league: '雷澤公開賽', home: '雷澤', away: '暗河', seriesHome: 0, seriesAway: 0, mapHome: 0, mapAway: 0, priceHome: 1.88, priceAway: 1.92, start: '11/28 19:00' },
  { id: 'E9', game: '彩虹六號', board: 'today', format: 'BO3', map: '即將開賽', league: '鐵門杯', home: '鐵門', away: '藍焰', seriesHome: 0, seriesAway: 0, mapHome: 0, mapAway: 0, priceHome: 2.05, priceAway: 1.75, start: '21:00' },
  { id: 'E10', game: '星海爭霸', board: 'early', format: 'BO5', map: '即將開賽', league: '星核邀請賽', home: '星核', away: '蟲潮', seriesHome: 0, seriesAway: 0, mapHome: 0, mapAway: 0, priceHome: 1.64, priceAway: 2.2, start: '11/29 16:00' },
  { id: 'E11', game: '英雄聯盟', board: 'early', format: 'BO5', map: '即將開賽', league: '曜博總決賽', home: '雲頂', away: '白虹', seriesHome: 0, seriesAway: 0, mapHome: 0, mapAway: 0, priceHome: 1.55, priceAway: 2.4, start: '11/29 17:00' },
  { id: 'E12', game: '王者榮耀', board: 'live', stream: true, format: 'BO5', map: '第1局', league: '洛陽邀請賽', home: '洛陽', away: '揚州', seriesHome: 0, seriesAway: 0, mapHome: 3, mapAway: 2, priceHome: 1.92, priceAway: 1.88, start: '16:20' },
]

export const seedBets: { id: string; title: string; stake: number; odds: number; status: '未結算' | '已結算' | '已取消'; at: string; result: string }[] = [
  { id: 'SB1', title: '英超 曼城 讓分 -0.5', stake: 200, odds: 1.92, status: '未結算', at: '2026-11-23 21:06', result: '進行中' },
  { id: 'SB2', title: 'NBA 湖人 大 224.5', stake: 100, odds: 1.87, status: '未結算', at: '2026-11-23 09:12', result: '進行中' },
  { id: 'SB3', title: '西甲 皇馬 獨贏', stake: 150, odds: 2.2, status: '已結算', at: '2026-11-22 22:40', result: '贏 ¥180.00' },
  { id: 'SB4', title: '曜博百家樂 01 莊', stake: 500, odds: 1.95, status: '已結算', at: '2026-11-22 18:16', result: '輸' },
  { id: 'SB5', title: '曜博時時彩 大', stake: 50, odds: 1.98, status: '已取消', at: '2026-11-21 11:02', result: '已退回' },
  { id: 'SB6', title: 'LCK T1 讓分 -1.5', stake: 80, odds: 1.93, status: '已結算', at: '2026-11-20 17:30', result: '贏 ¥74.40' },
]
