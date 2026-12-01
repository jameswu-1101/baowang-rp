import { useSyncExternalStore } from 'react'

export interface Member {
  id: string
  name: string
  level: string
  agent: string
  balance: number
  validBet: number
  status: string
  statusReason?: string
  registeredAt: string
  lastLogin: string
  phone: string
}

export interface VipLevel {
  level: string
  validBet: number
  rebate: string
  withdrawDaily: number
  fee: string
}

export interface FundRow {
  id: string
  member: string
  type: string
  amount: number
  channel: string
  status: string
  at: string
  reason?: string
}

export interface BetRow {
  id: string
  member: string
  product: string
  content: string
  stake: number
  payout: number
  status: string
  at: string
}

export interface RiskRow {
  id: string
  member: string
  reason: string
  level: string
  action: string
  at: string
}

export interface Campaign {
  id: string
  name: string
  type: string
  period: string
  joined: number
  status: string
  rule: string
}

export interface Notice {
  id: string
  title: string
  audience: string
  pinned: string
  status: string
}

export interface Marquee {
  id: string
  text: string
  pages: string
  status: string
}

export interface Mail {
  id: string
  title: string
  target: string
  sentAt: string
  readRate: string
}

export interface Banner {
  id: string
  slot: string
  title: string
  order: number
  status: string
}

export interface ProductLine {
  id: string
  name: string
  venues: number
  sort: number
  enabled: boolean
  status: string
}

export interface Venue {
  id: string
  line: string
  name: string
  status: string
  sort: number
}

export interface LimitTemplate {
  id: string
  name: string
  min: number
  max: number
  lines: string
}

export interface AgentRow {
  id: string
  name: string
  level: string
  parent: string
  members: number
  rate: string
  status: string
  monthValid: number
  monthProfit: number
}

export interface Plan {
  id: string
  name: string
  type: string
  rate: string
  cycle: string
  note: string
}

export interface DomainRow {
  id: string
  host: string
  agent: string
  type: string
  status: string
}

export interface ChatMessage {
  from: 'member' | 'agent' | 'system'
  text: string
  at: string
}

export interface Conversation {
  id: string
  memberId: string
  topic: string
  status: '排隊中' | '對話中' | '已結束'
  unread: number
  updatedAt: string
  messages: ChatMessage[]
}

export interface QuickReply {
  id: string
  title: string
  category: string
  content: string
}

export interface AdminUser {
  id: string
  name: string
  role: string
  status: string
  last: string
}

export interface Role {
  id: string
  name: string
  locked: boolean
  perms: Record<string, boolean>
}

export interface Channel {
  id: string
  name: string
  type: string
  fee: string
  status: string
}

export interface Audit {
  id: string
  operator: string
  action: string
  target: string
  ip: string
  at: string
}

export interface SubAgent {
  id: string
  name: string
  members: number
  valid: number
  winloss: number
  status: string
}

export interface DirectMember {
  id: string
  name: string
  valid: number
  winloss: number
  status: string
  joined: string
}

export interface SettlementLine {
  member: string
  valid: number
  winloss: number
}

export interface Settlement {
  id: string
  period: string
  valid: number
  winloss: number
  rate: string
  commission: number
  status: string
  lines: SettlementLine[]
}

export interface CashOrder {
  id: string
  member: string
  agent: string
  type: string
  amount: number
  channel: string
  status: string
  risk: string
  at: string
}

export interface RiskRule {
  id: string
  name: string
  condition: string
  action: string
  enabled: boolean
}

export interface MatchRow {
  id: string
  sport: string
  name: string
  start: string
  status: string
}

export interface AbnormalBet {
  id: string
  member: string
  match: string
  stake: number
  reason: string
  status: string
}

export interface BonusClaim {
  id: string
  member: string
  campaign: string
  amount: number
  rolloverNeed: number
  rolloverDone: number
  status: string
}

export interface SiteRow {
  id: string
  brand: string
  domain: string
  currency: string
  products: string
  takeRate: string
  status: string
}

export interface DomainRequest {
  id: string
  agent: string
  host: string
  status: string
  at: string
}

export interface AgentNotice {
  id: string
  title: string
  text: string
  read: boolean
  at: string
}

export interface Material {
  id: string
  name: string
  size: string
}

export interface Withdraw {
  id: string
  amount: number
  method: string
  status: string
  at: string
}

export const permLabels = [
  ['dashboard', '數據總覽'],
  ['members', '會員管理'],
  ['ops', '運營管理'],
  ['products', '產品管理'],
  ['agents', '代理管理'],
  ['support', '客服管理'],
  ['finance', '資金管理'],
  ['reports', '報表'],
  ['system', '系統管理'],
] as const

function allPerms(on: boolean): Record<string, boolean> {
  return Object.fromEntries(permLabels.map(([key]) => [key, on]))
}

const listeners = new Set<() => void>()
let version = 0
const proxyCache = new WeakMap<object, object>()

function refresh() {
  version += 1
  listeners.forEach((listener) => listener())
}

function reactive<T extends object>(target: T): T {
  const cached = proxyCache.get(target)
  if (cached) return cached as T
  const proxy = new Proxy(target, {
    get(obj, key, receiver) {
      const value = Reflect.get(obj, key, receiver)
      if (typeof value === 'object' && value !== null) return reactive(value)
      return value
    },
    set(obj, key, value, receiver) {
      const current = Reflect.get(obj, key, receiver)
      const ok = Reflect.set(obj, key, value, receiver)
      if (!Object.is(current, value)) refresh()
      return ok
    },
  })
  proxyCache.set(target, proxy)
  return proxy
}

export function useDb() {
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => version,
    () => version,
  )
  return db
}

export const db = reactive({
  members: [
    { id: 'M100281', name: '林承翰', level: 'VIP3', agent: '華南一組', balance: 12840.5, validBet: 620000, status: '正常', registeredAt: '2026-09-12 14:22', lastLogin: '2026-11-23 09:41', phone: '0912***318' },
    { id: 'M100552', name: '周子安', level: 'VIP1', agent: '華東二組', balance: 860.2, validBet: 18600, status: '正常', registeredAt: '2026-10-02 11:05', lastLogin: '2026-11-23 08:16', phone: '0988***220' },
    { id: 'M100884', name: '許安然', level: 'VIP5', agent: '華南一組', balance: 240.0, validBet: 2680000, status: '凍結', statusReason: '短時間多次提現', registeredAt: '2026-06-18 19:40', lastLogin: '2026-11-23 09:33', phone: '0933***771' },
    { id: 'M101024', name: '陳品妍', level: '普通', agent: '西南三組', balance: 3200, validBet: 2400, status: '正常', registeredAt: '2026-11-20 21:12', lastLogin: '2026-11-23 07:02', phone: '0955***014' },
    { id: 'M101108', name: '吳柏宇', level: 'VIP2', agent: '華北直營', balance: 15660, validBet: 146000, status: '正常', registeredAt: '2026-08-01 09:18', lastLogin: '2026-11-22 23:48', phone: '0921***663' },
    { id: 'M101276', name: '張可恩', level: 'VIP4', agent: '海外A', balance: 80, validBet: 1260000, status: '停用', statusReason: '長時間無登入後突然大額', registeredAt: '2026-04-09 16:27', lastLogin: '2026-11-11 12:04', phone: '0972***908' },
    { id: 'M101330', name: '黃信宏', level: '普通', agent: '華東二組', balance: 540, validBet: 860, status: '正常', registeredAt: '2026-11-22 18:45', lastLogin: '2026-11-23 10:02', phone: '0918***442' },
    { id: 'M101402', name: '蔡依婷', level: 'VIP3', agent: '廣州分組', balance: 9780, validBet: 540000, status: '正常', registeredAt: '2026-07-14 13:09', lastLogin: '2026-11-23 09:11', phone: '0966***125' },
  ] as Member[],
  vipLevels: [
    { level: '普通', validBet: 0, rebate: '0%', withdrawDaily: 5000, fee: '0%' },
    { level: 'VIP1', validBet: 10000, rebate: '0.20%', withdrawDaily: 20000, fee: '0%' },
    { level: 'VIP2', validBet: 50000, rebate: '0.30%', withdrawDaily: 50000, fee: '0%' },
    { level: 'VIP3', validBet: 200000, rebate: '0.40%', withdrawDaily: 100000, fee: '0%' },
    { level: 'VIP4', validBet: 800000, rebate: '0.50%', withdrawDaily: 200000, fee: '0%' },
    { level: 'VIP5', validBet: 2000000, rebate: '0.60%', withdrawDaily: 500000, fee: '0%' },
  ] as VipLevel[],
  funds: [
    { id: 'F88121', member: '林承翰', type: '充值', amount: 5000, channel: '銀行轉帳（示意）', status: '完成', at: '2026-11-23 09:18' },
    { id: 'F88122', member: '林承翰', type: '提現', amount: -2000, channel: '銀行轉帳（示意）', status: '待審核', at: '2026-11-23 09:40' },
    { id: 'F88091', member: '許安然', type: '提現', amount: -50000, channel: '雲錢包（示意）', status: '拒絕', reason: '凍結帳號仍申請提現', at: '2026-11-23 09:28' },
    { id: 'F88077', member: '吳柏宇', type: '充值', amount: 8000, channel: '雲錢包（示意）', status: '完成', at: '2026-11-23 08:04' },
    { id: 'F88012', member: '陳品妍', type: '調整', amount: 100, channel: '人工補點', status: '完成', at: '2026-11-22 16:20' },
    { id: 'F87990', member: '周子安', type: '充值', amount: 1000, channel: '銀行轉帳（示意）', status: '完成', at: '2026-11-22 12:41' },
    { id: 'F87941', member: '林承翰', type: '提現', amount: -3000, channel: '銀行轉帳（示意）', status: '完成', at: '2026-11-20 20:15' },
    { id: 'F87902', member: '林承翰', type: '充值', amount: 10000, channel: '雲錢包（示意）', status: '完成', at: '2026-11-19 13:02' },
    { id: 'F88130', member: '黃信宏', type: '充值', amount: 500, channel: '銀行轉帳（示意）', status: '完成', at: '2026-11-23 06:58' },
    { id: 'F88064', member: '許安然', type: '提現', amount: -30000, channel: '雲錢包（示意）', status: '完成', at: '2026-11-23 07:46' },
    { id: 'F87820', member: '許安然', type: '充值', amount: 60000, channel: '雲錢包（示意）', status: '完成', at: '2026-11-22 18:30' },
    { id: 'F87760', member: '蔡依婷', type: '充值', amount: 5000, channel: '銀行轉帳（示意）', status: '完成', at: '2026-11-21 10:10' },
  ] as FundRow[],
  bets: [
    { id: 'B33091', member: '林承翰', product: '體育', content: '足球 讓球', stake: 500, payout: 0, status: '未結算', at: '2026-11-23 09:05' },
    { id: 'B33088', member: '蔡依婷', product: '體育', content: '籃球 大小', stake: 1200, payout: 0, status: '未結算', at: '2026-11-23 08:56' },
    { id: 'B33012', member: '周子安', product: '真人', content: '百家樂 莊', stake: 2000, payout: 3900, status: '已結算', at: '2026-11-22 23:11' },
    { id: 'B32980', member: '吳柏宇', product: '電子', content: '星城旋轉', stake: 300, payout: 40, status: '已結算', at: '2026-11-22 21:02' },
    { id: 'B32911', member: '許安然', product: '真人', content: '百家樂 閒', stake: 20000, payout: 0, status: '已結算', at: '2026-11-22 19:44' },
    { id: 'B32870', member: '黃信宏', product: '彩票', content: '快開 定位', stake: 50, payout: 0, status: '已結算', at: '2026-11-23 07:18' },
    { id: 'B32790', member: '林承翰', product: '真人', content: '百家樂 莊', stake: 1000, payout: 1950, status: '已結算', at: '2026-11-22 22:40' },
    { id: 'B32702', member: '林承翰', product: '體育', content: '籃球 讓分', stake: 800, payout: 0, status: '已結算', at: '2026-11-22 20:12' },
    { id: 'B32940', member: '許安然', product: '真人', content: '百家樂 莊', stake: 30000, payout: 58500, status: '已結算', at: '2026-11-22 20:03' },
    { id: 'B32930', member: '周子安', product: '電子', content: '星城旋轉', stake: 200, payout: 0, status: '已結算', at: '2026-11-22 13:10' },
  ] as BetRow[],
  risks: [
    { id: 'K1', member: '許安然', reason: '短時間多次提現', level: '高', action: '已凍結', at: '2026-11-23 09:36' },
    { id: 'K2', member: '黃信宏', reason: '同裝置多帳號', level: '中', action: '觀察', at: '2026-11-23 07:40' },
    { id: 'K3', member: '張可恩', reason: '長時間無登入後突然大額', level: '中', action: '已停用', at: '2026-11-11 12:10' },
    { id: 'K4', member: '陳品妍', reason: '新註冊立即大額充值', level: '低', action: '觀察', at: '2026-11-20 21:20' },
  ] as RiskRow[],
  campaigns: [
    { id: 'C01', name: '週週體育返水', type: '返水', period: '每週一結算', joined: 1860, status: '已上架', rule: '體育有效投注 0.4%，每週一入帳，示意規則。' },
    { id: 'C02', name: '新會員首存', type: '首存', period: '2026-11-01 至 2026-11-30', joined: 426, status: '已上架', rule: '首存滿 500 送 18%，最高 1888，示意規則。' },
    { id: 'C03', name: '真人連勝', type: '活動', period: '2026-11-18 至 2026-11-24', joined: 96, status: '草稿', rule: '連續三局有效注單可領固定彩金，示意規則。' },
    { id: 'C04', name: '中秋加碼', type: '活動', period: '2026-09-15 至 2026-09-17', joined: 2404, status: '已下架', rule: '已結束的檔期，只供查閱。' },
  ] as Campaign[],
  notices: [
    { id: 'N1', title: '週三維護 02:00–04:00', audience: '全體會員', pinned: '置頂', status: '發布中' },
    { id: 'N2', title: '體育早盤延遲開盤', audience: '體育會員', pinned: '一般', status: '發布中' },
    { id: 'N3', title: '十月結算說明', audience: '全體代理', pinned: '一般', status: '已下架' },
  ] as Notice[],
  marquees: [
    { id: 'Q1', text: '體育早盤已開放，請留意盤口變更。', pages: '首頁、體育', status: '播放中' },
    { id: 'Q2', text: '週三凌晨例行維護，屆時將暫停投注。', pages: '全站', status: '播放中' },
    { id: 'Q3', text: '新會員首存活動進行中。', pages: '首頁', status: '暫停' },
  ] as Marquee[],
  mails: [
    { id: 'I1', title: 'VIP3 保級提醒', target: 'VIP3', sentAt: '2026-11-22 18:00', readRate: '62%' },
    { id: 'I2', title: '提現審核補件', target: '指定會員 12 人', sentAt: '2026-11-23 09:10', readRate: '41%' },
    { id: 'I3', title: '週週返水已入帳', target: '上週有體育投注', sentAt: '2026-11-17 10:00', readRate: '88%' },
  ] as Mail[],
  banners: [
    { id: 'BN1', slot: '首頁頂部', title: '週週返水', order: 1, status: '上線' },
    { id: 'BN2', slot: '首頁頂部', title: '新會員首存', order: 2, status: '上線' },
    { id: 'BN3', slot: '體育頁', title: '歐洲盤口', order: 1, status: '下線' },
  ] as Banner[],
  lines: [
    { id: 'PL1', name: '體育', venues: 2, sort: 1, enabled: true, status: '啟用' },
    { id: 'PL2', name: '真人', venues: 2, sort: 2, enabled: true, status: '啟用' },
    { id: 'PL3', name: '電子', venues: 1, sort: 3, enabled: true, status: '啟用' },
    { id: 'PL4', name: '彩票', venues: 1, sort: 4, enabled: true, status: '啟用' },
    { id: 'PL5', name: '棋牌', venues: 1, sort: 5, enabled: false, status: '停用' },
    { id: 'PL6', name: '電競', venues: 1, sort: 6, enabled: true, status: '啟用' },
  ] as ProductLine[],
  venues: [
    { id: 'V01', line: '體育', name: '曜博體育', status: '啟用', sort: 1 },
    { id: 'V02', line: '體育', name: '歐洲盤口', status: '啟用', sort: 2 },
    { id: 'V03', line: '真人', name: '歐亞廳', status: '啟用', sort: 1 },
    { id: 'V04', line: '真人', name: '亞洲廳', status: '維護', sort: 2 },
    { id: 'V05', line: '電子', name: '星城電子', status: '啟用', sort: 1 },
    { id: 'V06', line: '彩票', name: '快開彩', status: '啟用', sort: 1 },
    { id: 'V07', line: '棋牌', name: '牌桌一廳', status: '停用', sort: 1 },
    { id: 'V08', line: '電競', name: '電競盤', status: '啟用', sort: 1 },
  ] as Venue[],
  limits: [
    { id: 'LT1', name: '一般盤', min: 10, max: 20000, lines: '全產品' },
    { id: 'LT2', name: 'VIP 盤', min: 50, max: 100000, lines: '體育、真人' },
    { id: 'LT3', name: '新手盤', min: 5, max: 2000, lines: '電子、彩票' },
  ] as LimitTemplate[],
  agents: [
    { id: 'A001', name: '華南一組', level: '總代', parent: '—', members: 860, rate: '30%', status: '正常', monthValid: 1820000, monthProfit: 126400 },
    { id: 'A014', name: '廣州分組', level: '代理', parent: '華南一組', members: 210, rate: '20%', status: '正常', monthValid: 420000, monthProfit: 18600 },
    { id: 'A002', name: '華東二組', level: '總代', parent: '—', members: 640, rate: '28%', status: '正常', monthValid: 980000, monthProfit: 74200 },
    { id: 'A003', name: '西南三組', level: '總代', parent: '—', members: 410, rate: '25%', status: '正常', monthValid: 560000, monthProfit: 22800 },
    { id: 'A004', name: '華北直營', level: '直營', parent: '平台', members: 1204, rate: '—', status: '正常', monthValid: 2460000, monthProfit: 188000 },
    { id: 'A009', name: '海外A', level: '總代', parent: '—', members: 188, rate: '32%', status: '凍結', monthValid: 120000, monthProfit: -8600 },
  ] as AgentRow[],
  plans: [
    { id: 'S1', name: '標準佔成', type: '負盈利佔成', rate: '25%–32%', cycle: '每月', note: '負盈利結轉，下月抵扣。' },
    { id: 'S2', name: '流水佣金', type: '有效投注', rate: '0.30%', cycle: '每週', note: '只計已結算的有效投注。' },
    { id: 'S3', name: '直營不計佣', type: '直營', rate: '—', cycle: '—', note: '平台直營線，不產生代理佣金。' },
  ] as Plan[],
  domains: [
    { id: 'D1', host: 'hn.yaobo.example', agent: '華南一組', type: '代理專屬', status: '啟用' },
    { id: 'D2', host: 'gz.yaobo.example', agent: '廣州分組', type: '代理專屬', status: '啟用' },
    { id: 'D3', host: 'hd.yaobo.example', agent: '華東二組', type: '代理專屬', status: '啟用' },
    { id: 'D4', host: 'os.yaobo.example', agent: '海外A', type: '代理專屬', status: '停用' },
  ] as DomainRow[],
  conversations: [
    {
      id: 'C24018',
      memberId: 'M100281',
      topic: '提現尚未到帳',
      status: '對話中',
      unread: 1,
      updatedAt: '09:42',
      messages: [
        { from: 'system', text: '會員從 H5 首頁進線', at: '09:41' },
        { from: 'member', text: '早上 9:40 申請的提現還沒看到狀態變化。', at: '09:42' },
      ],
    },
    {
      id: 'C23966',
      memberId: 'M101330',
      topic: '無法進入亞洲廳',
      status: '排隊中',
      unread: 1,
      updatedAt: '10:05',
      messages: [
        { from: 'system', text: '會員從真人頁進線', at: '10:04' },
        { from: 'member', text: '點亞洲廳一直顯示維護。', at: '10:05' },
      ],
    },
    {
      id: 'C24011',
      memberId: 'M100552',
      topic: '首存彩金未入帳',
      status: '對話中',
      unread: 0,
      updatedAt: '08:20',
      messages: [
        { from: 'member', text: '昨天首存 1000，活動彩金還沒有。', at: '08:02' },
        { from: 'agent', text: '已幫你對活動名單，確認後會回覆。', at: '08:20' },
      ],
    },
    {
      id: 'C24002',
      memberId: 'M100884',
      topic: '帳號被凍結',
      status: '排隊中',
      unread: 2,
      updatedAt: '09:50',
      messages: [
        { from: 'system', text: '會員從 PC 登入頁進線', at: '09:48' },
        { from: 'member', text: '為什麼我的帳號突然不能提現？', at: '09:49' },
        { from: 'member', text: '我要求人工馬上處理。', at: '09:50' },
      ],
    },
    {
      id: 'C23980',
      memberId: 'M101402',
      topic: '想改綁定手機',
      status: '已結束',
      unread: 0,
      updatedAt: '昨天',
      messages: [
        { from: 'member', text: '舊門號不用了，想換成新的。', at: '14:40' },
        { from: 'agent', text: '已依驗證結果更新。', at: '15:16' },
        { from: 'system', text: '客服 cs.chen 結束對話', at: '15:17' },
      ],
    },
  ] as Conversation[],
  replies: [
    { id: 'R1', title: '提現審核中', category: '資金', content: '提現已在審核，通過後會依原通道退出，請再稍候。' },
    { id: 'R2', title: '活動核對中', category: '活動', content: '活動資格正在核對，確認符合後會補入帳。' },
    { id: 'R3', title: '場館維護', category: '產品', content: '此場館維護中，可先使用同產品線的其他場館。' },
    { id: 'R4', title: '需補驗證', category: '帳號', content: '請提供註冊手機末三碼，我們再協助處理。' },
  ] as QuickReply[],
  admins: [
    { id: 'U01', name: 'demo.ops', role: '超級管理員', status: '啟用', last: '2026-11-23 08:02' },
    { id: 'U02', name: 'ops.lin', role: '運營', status: '啟用', last: '2026-11-23 09:12' },
    { id: 'U03', name: 'cs.chen', role: '客服', status: '啟用', last: '2026-11-23 09:48' },
    { id: 'U04', name: 'fin.wu', role: '財務', status: '啟用', last: '2026-11-22 18:30' },
    { id: 'U05', name: 'risk.ho', role: '風控', status: '停用', last: '2026-10-30 11:02' },
  ] as AdminUser[],
  roles: [
    { id: 'R1', name: '超級管理員', locked: true, perms: allPerms(true) },
    { id: 'R2', name: '運營', locked: false, perms: { ...allPerms(false), dashboard: true, ops: true, products: true } },
    { id: 'R3', name: '客服', locked: false, perms: { ...allPerms(false), members: true, support: true } },
    { id: 'R4', name: '財務', locked: false, perms: { ...allPerms(false), dashboard: true, members: true, finance: true, reports: true, system: true } },
    { id: 'R5', name: '風控', locked: false, perms: { ...allPerms(false), dashboard: true, members: true, agents: true } },
  ] as Role[],
  channels: [
    { id: 'P1', name: '銀行轉帳（示意）', type: '法幣', fee: '0.0%', status: '啟用' },
    { id: 'P2', name: '雲錢包（示意）', type: '法幣', fee: '1.2%', status: '啟用' },
    { id: 'P3', name: 'USDT（示意）', type: '加密貨幣', fee: '0.5%', status: '停用' },
  ] as Channel[],
  audits: [
    { id: 'L900', operator: 'demo.ops', action: '登入後台', target: '平台後台', ip: '10.8.0.12', at: '2026-11-23 08:02' },
    { id: 'L901', operator: 'ops.lin', action: '上架活動', target: '週週體育返水', ip: '10.8.0.20', at: '2026-11-23 09:12' },
    { id: 'L902', operator: 'risk.ho', action: '凍結會員', target: '許安然', ip: '10.8.0.31', at: '2026-11-23 09:36' },
    { id: 'L903', operator: 'cs.chen', action: '回覆工單', target: 'T24011', ip: '10.8.0.18', at: '2026-11-23 08:20' },
    { id: 'L904', operator: 'fin.wu', action: '拒絕提現', target: 'F88091', ip: '10.8.0.15', at: '2026-11-23 09:28' },
    { id: 'L905', operator: 'demo.ops', action: '調整限紅', target: 'VIP 盤', ip: '10.8.0.12', at: '2026-11-22 17:40' },
  ] as Audit[],
  site: {
    name: '曜博包網',
    timezone: 'UTC+8',
    currency: 'CNY',
    supportHours: '09:00–24:00',
    maintenance: false,
  },
  subAgents: [
    { id: 'A014', name: '廣州分組', members: 210, valid: 86500, winloss: 6200, status: '正常' },
    { id: 'A015', name: '深圳分組', members: 166, valid: 54200, winloss: -1800, status: '正常' },
    { id: 'A016', name: '佛山分組', members: 98, valid: 22100, winloss: 2460, status: '正常' },
    { id: 'A017', name: '東莞分組', members: 74, valid: 9800, winloss: 410, status: '凍結' },
  ] as SubAgent[],
  directMembers: [
    { id: 'M100281', name: '林承翰', valid: 12600, winloss: 840, status: '正常', joined: '2026-09-12' },
    { id: 'M100884', name: '許安然', valid: 48000, winloss: 12600, status: '凍結', joined: '2026-06-18' },
    { id: 'M101402', name: '蔡依婷', valid: 8400, winloss: -1200, status: '正常', joined: '2026-07-14' },
    { id: 'M101510', name: '高子謙', valid: 2100, winloss: 360, status: '正常', joined: '2026-11-02' },
    { id: 'M101588', name: '羅安琪', valid: 660, winloss: -80, status: '正常', joined: '2026-11-19' },
  ] as DirectMember[],
  settlements: [
    {
      id: 'S202609',
      period: '2026-09',
      valid: 1420000,
      winloss: 86000,
      rate: '30%',
      commission: 25800,
      status: '已發放',
      lines: [
        { member: '林承翰', valid: 220000, winloss: 14000 },
        { member: '許安然', valid: 860000, winloss: 62000 },
        { member: '蔡依婷', valid: 340000, winloss: 10000 },
      ],
    },
    {
      id: 'S202610',
      period: '2026-10',
      valid: 1680000,
      winloss: 112000,
      rate: '30%',
      commission: 33600,
      status: '已發放',
      lines: [
        { member: '林承翰', valid: 260000, winloss: 18000 },
        { member: '許安然', valid: 980000, winloss: 76000 },
        { member: '蔡依婷', valid: 440000, winloss: 18000 },
      ],
    },
    {
      id: 'S202611',
      period: '2026-11（未結）',
      valid: 980000,
      winloss: 86400,
      rate: '30%',
      commission: 25920,
      status: '預估',
      lines: [
        { member: '林承翰', valid: 180000, winloss: 12600 },
        { member: '許安然', valid: 520000, winloss: 64000 },
        { member: '蔡依婷', valid: 160000, winloss: 8200 },
        { member: '高子謙', valid: 120000, winloss: 1600 },
      ],
    },
  ] as Settlement[],
  withdraws: [
    { id: 'W19', amount: 20000, method: '銀行卡（示意）', status: '待審核', at: '2026-11-20 15:02' },
    { id: 'W14', amount: 33600, method: '銀行卡（示意）', status: '已發放', at: '2026-11-05 11:20' },
  ] as Withdraw[],
  promo: {
    code: 'YB-HN-018',
    link: 'https://play.yaobo.example/r/YB-HN-018',
  },
  cashOrders: [
    { id: 'C88140', member: '陳品妍', agent: '西南三組', type: '充值', amount: 3000, channel: '銀行轉帳（示意）', status: '待審核', risk: '', at: '2026-11-23 10:12' },
    { id: 'C88122', member: '林承翰', agent: '華南一組', type: '提現', amount: 2000, channel: '銀行轉帳（示意）', status: '待審核', risk: '', at: '2026-11-23 09:40' },
    { id: 'C88091', member: '許安然', agent: '華南一組', type: '提現', amount: 50000, channel: '雲錢包（示意）', status: '待審核', risk: '凍結帳號申請提現', at: '2026-11-23 09:28' },
    { id: 'C88105', member: '黃信宏', agent: '華東二組', type: '提現', amount: 800, channel: '銀行轉帳（示意）', status: '待審核', risk: '註冊未滿 24 小時', at: '2026-11-23 10:06' },
    { id: 'C88077', member: '吳柏宇', agent: '華北直營', type: '充值', amount: 8000, channel: '雲錢包（示意）', status: '完成', risk: '', at: '2026-11-23 08:04' },
  ] as CashOrder[],
  riskRules: [
    { id: 'RR1', name: '大額提現', condition: '單筆提現超過 2 萬', action: '轉人工', enabled: true },
    { id: 'RR2', name: '凍結帳號', condition: '凍結帳號仍申請提現', action: '建議拒絕', enabled: true },
    { id: 'RR3', name: '新會員提現', condition: '註冊未滿 24 小時就提現', action: '轉人工', enabled: true },
  ] as RiskRule[],
  matches: [
    { id: 'MT1', sport: '足球', name: '曼城 vs 阿森納', start: '2026-11-23 22:00', status: '開盤' },
    { id: 'MT2', sport: '籃球', name: '湖人 vs 塞爾提克', start: '2026-11-23 09:00', status: '進行中' },
    { id: 'MT3', sport: '足球', name: '皇馬 vs 巴薩', start: '2026-11-22 03:00', status: '結束' },
  ] as MatchRow[],
  abnormalBets: [
    { id: 'B33091', member: '林承翰', match: '皇馬 vs 巴薩', stake: 500, reason: '賽事已結束仍未結算', status: '待覆核' },
    { id: 'B32911', member: '許安然', match: '歐亞廳 百家樂', stake: 20000, reason: '派彩與盤口不一致', status: '待覆核' },
  ] as AbnormalBet[],
  bonusClaims: [
    { id: 'BNC1', member: '周子安', campaign: '新會員首存', amount: 180, rolloverNeed: 1000, rolloverDone: 400, status: '待發放' },
    { id: 'BNC2', member: '蔡依婷', campaign: '真人連勝', amount: 88, rolloverNeed: 500, rolloverDone: 120, status: '待審核' },
    { id: 'BNC3', member: '林承翰', campaign: '週週體育返水', amount: 248, rolloverNeed: 0, rolloverDone: 0, status: '已發放' },
  ] as BonusClaim[],
  sites: [
    { id: 'ST1', brand: '曜博', domain: 'play.yaobo.example', currency: 'CNY', products: '體育、真人、電子', takeRate: '8%', status: '啟用' },
    { id: 'ST2', brand: '曜博越南', domain: 'vn.yaobo.example', currency: 'USD', products: '體育、電競', takeRate: '10%', status: '啟用' },
    { id: 'ST3', brand: '曜博試營', domain: 'try.yaobo.example', currency: 'CNY', products: '彩票', takeRate: '6%', status: '維護' },
  ] as SiteRow[],
  domainRequests: [
    { id: 'DR1', agent: '華南一組', host: 'xm.yaobo.example', status: '待審核', at: '2026-11-23 09:20' },
  ] as DomainRequest[],
  agentNotices: [
    { id: 'AN1', title: '下級被凍結', text: '東莞分組目前為凍結，新會員暫時無法從這條線註冊。', read: false, at: '2026-11-23 08:10' },
    { id: 'AN2', title: '佣金已發放', text: '2026-10 結算單已發放，可在佣金管理查看。', read: false, at: '2026-11-05 11:20' },
    { id: 'AN3', title: '提現審核中', text: '單號 W19 已送出，等平台審核。', read: true, at: '2026-11-20 15:02' },
  ] as AgentNotice[],
  materials: [
    { id: 'AD1', name: '首頁橫幅', size: '1200×400' },
    { id: 'AD2', name: '方形貼文', size: '800×800' },
    { id: 'AD3', name: '故事版', size: '1080×1920' },
  ] as Material[],
})

let pushToast: (text: string) => void = (text) => {
  console.info(text)
}

export function bindToast(fn: (text: string) => void) {
  pushToast = fn
}

export function toast(text: string) {
  pushToast(text)
}

export function nowText() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? ''
  return `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')}`
}

export function notifyAgent(title: string, text: string) {
  db.agentNotices.unshift({ id: `AN${Date.now()}`, title, text, read: false, at: nowText() })
}

export function nextAgentId() {
  const next = [...db.agents, ...db.subAgents].reduce((max, item) => Math.max(max, Number(item.id.replace(/\D/g, '')) || 0), 0) + 1
  return `A${String(next).padStart(3, '0')}`
}

export function pushLog(action: string, target: string) {
  db.audits.unshift({
    id: `L${Date.now()}`,
    operator: 'demo.ops',
    action,
    target,
    ip: '10.8.0.12',
    at: nowText(),
  })
}

export function nextVip(member: Member) {
  const index = db.vipLevels.findIndex((item) => item.level === member.level)
  const next = db.vipLevels[index + 1]
  if (!next) return { next: '', gap: 0 }
  return { next: next.level, gap: Math.max(0, next.validBet - member.validBet) }
}

export function money(value: number) {
  const sign = value < 0 ? '-' : ''
  const abs = Math.abs(value).toLocaleString('zh-Hant', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return `${sign}¥${abs}`
}

export function num(value: number) {
  return value.toLocaleString('zh-Hant')
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    toast('已複製')
  } catch {
    toast('這台瀏覽器不允許複製，請手動選取')
  }
}
