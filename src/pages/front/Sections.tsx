import { Button, Input, InputNumber } from 'antd'
import { useEffect, useState } from 'react'
import { boardCovers, boardVendors, esportIcons, jackpotLogo, partners, promoBanners, serviceLogo, slotCovers, slotVendorsLogos } from '../../front/cdn'
import { boardGames, boardTabs, dealerSpeeds, dealerTables, esportBoards, esportGames, esportMatches, jackpotMeters, jackpotWins, lottoCategories, lottoGames, lottoRecords, lottoViews, promoTabs, promos, seedBets, slotGames, slotHomeTabs, slotVendors, supportFaqs, vipLevels, type EsportGame, type SlotGroup } from '../../front/catalog'
import { fixtures, type Fixture } from '../../front/events'
import type { MenuKey } from '../../front/menu'
import { money, toast } from '../../state'

export interface LedgerRow {
  id: string
  kind: '投注' | '充值' | '提現'
  title: string
  amount: number
  at: string
}

const channels = [
  { name: '銀行轉帳（示意）', limit: '100 – 50,000', eta: '送出後立即反映餘額' },
  { name: '雲錢包（示意）', limit: '50 – 20,000', eta: '送出後立即反映餘額' },
]
const amounts = [100, 500, 1000, 3000, 5000]

export function SectionView({ menuKey, live, ledger, balance, onPick, onOpen, onMoney }: {
  menuKey: MenuKey
  live: Fixture[]
  ledger: LedgerRow[]
  balance: number
  onPick: (match: string, pick: string, price: number) => void
  onOpen: (key: MenuKey) => void
  onMoney: (kind: '充值' | '提現', channel: string, amount: number) => void
}) {
  if (menuKey === 'live') return <LiveView live={live} onPick={onPick} />
  if (menuKey === 'dealer') return <DealerView onPick={onPick} onOpen={onOpen} />
  if (menuKey === 'board') return <BoardView onPick={onPick} onOpen={onOpen} />
  if (menuKey === 'lotto') return <LottoView onPick={onPick} onOpen={onOpen} />
  if (menuKey === 'esport') return <EsportView onPick={onPick} onOpen={onOpen} />
  if (menuKey === 'electronic' || menuKey === 'slot' || menuKey === 'jackpot') return <SlotView mode={menuKey} onPick={onPick} />
  if (menuKey === 'fun') return <FunView onOpen={onOpen} />
  if (menuKey === 'support') return <SupportView />
  if (menuKey === 'promo') return <PromoView />
  if (menuKey === 'mine') return <MineView balance={balance} onOpen={onOpen} />
  if (menuKey === 'deposit' || menuKey === 'withdraw') return <CashView kind={menuKey === 'deposit' ? '充值' : '提現'} balance={balance} ledger={ledger} onMoney={onMoney} />
  if (menuKey === 'vip') return <VipView />
  if (menuKey === 'betRecord' || menuKey === 'fundRecord') return <LedgerView title={menuKey === 'betRecord' ? '投注記錄' : '資金記錄'} kind={menuKey} ledger={ledger} />
  return null
}

function Chips<T extends string>({ items, value, onChange }: { items: readonly T[]; value: T; onChange: (value: T) => void }) {
  return (
    <div className="sport-chips">
      {items.map((item) => (
        <button key={item} type="button" className={item === value ? 'on' : ''} onClick={() => onChange(item)}>{item}</button>
      ))}
    </div>
  )
}

const roadPatterns = ['全路', '長莊', '長閒', '大路單跳', '一廳兩房', '長路轉單跳', '逢莊跳', '逢閒跳'] as const
const dealerGameTabs = ['優選', '好路', '百家樂', '多台', '真人秀', '龍虎', '輪盤', '骰寶', '幸運輪'] as const
const vendors = ['全部', '曜博', '雲棋', '星局', '方牌', '海潮'] as const
const halls = [
  { key: 'dealer', label: '真人' },
  { key: 'esport', label: '電競' },
  { key: 'board', label: '棋牌' },
  { key: 'lotto', label: '彩票' },
] as const

function HallTabs({ current, onOpen }: { current: (typeof halls)[number]['key']; onOpen: (key: MenuKey) => void }) {
  return (
    <div className="sport-hall-tabs">
      {halls.map((item) => (
        <button key={item.key} type="button" className={item.key === current ? 'on' : ''} onClick={() => onOpen(item.key)}>{item.label}</button>
      ))}
    </div>
  )
}

function DealerView({ onPick, onOpen }: { onPick: (match: string, pick: string, price: number) => void; onOpen: (key: MenuKey) => void }) {
  const [tab, setTab] = useState<(typeof dealerGameTabs)[number]>('好路')
  const [speed, setSpeed] = useState<(typeof dealerSpeeds)[number]>('全部')
  const [pattern, setPattern] = useState<(typeof roadPatterns)[number]>('全路')
  const tables = dealerTables.filter((item) => {
    if (speed !== '全部' && item.speed !== speed) return false
    if (tab === '好路' || tab === '優選' || tab === '多台' || tab === '真人秀') return true
    if (tab === '百家樂') return item.name.includes('百家樂')
    return item.game === tab
  })
  return (
    <section>
      <HallTabs current="dealer" onOpen={onOpen} />
      <div className="sport-toolbar">
        <div className="sport-pills">
          {dealerGameTabs.map((item) => (
            <button key={item} type="button" className={item === tab ? 'on' : ''} onClick={() => setTab(item)}>{item}</button>
          ))}
        </div>
        <div className="sport-filters">
          {dealerSpeeds.map((item) => (
            <button key={item} type="button" className={item === speed ? 'on' : ''} onClick={() => setSpeed(item)}>{item}</button>
          ))}
        </div>
        <div className="sport-filters">
          {roadPatterns.map((item) => (
            <button key={item} type="button" className={item === pattern ? 'on' : ''} onClick={() => setPattern(item)}>{item}</button>
          ))}
        </div>
      </div>
      <div className="sport-tables">
        {tables.map((table) => {
          const marks = counts(table.road)
          return (
            <article key={table.id} className="sport-table">
              <header><b>曜博</b><span>{table.players}</span></header>
              <BigRoad road={table.road} />
              <div className="sport-road-stats">{marks.map(([mark, count]) => <span key={mark}>{mark} {count}</span>)}</div>
              <div className="sport-mini-odds">
                {table.bets.map((bet) => (
                  <button key={bet.label} type="button" onClick={() => onPick(table.name, bet.label, bet.price)}>{bet.label} {bet.price.toFixed(2)}</button>
                ))}
              </div>
            </article>
          )
        })}
      </div>
      {tables.length ? null : <p className="sport-empty">這個篩選沒有桌台。</p>}
    </section>
  )
}

function BoardView({ onPick, onOpen }: { onPick: (match: string, pick: string, price: number) => void; onOpen: (key: MenuKey) => void }) {
  const pills = ['熱門', '全部', ...boardTabs.filter((item) => item !== '熱門')] as const
  const [tab, setTab] = useState<(typeof pills)[number]>('熱門')
  const [vendor, setVendor] = useState<(typeof vendors)[number]>('全部')
  const source = boardGames.filter((game) => vendor === '全部' || vendorOf(game.name) === vendor)
  const groups = tab === '熱門' || tab === '全部' ? boardTabs.filter((item) => item !== '熱門') : [tab]
  return (
    <section>
      <HallTabs current="board" onOpen={onOpen} />
      <div className="sport-toolbar">
        <div className="sport-icon-tabs">
          {pills.map((item) => (
            <button key={item} type="button" className={item === tab ? 'on' : ''} onClick={() => setTab(item)}>
              <i>{item.slice(0, 1)}</i>
              {item}
            </button>
          ))}
        </div>
        <div className="sport-vendors">
          {boardVendors.map((src) => (
            <button key={src} type="button" onClick={() => setVendor('全部')}><img src={src} alt="" /></button>
          ))}
        </div>
      </div>
      {groups.map((group) => {
        const games = source.filter((game) => game.tab === group)
        if (!games.length) return null
        return (
          <div key={group}>
            <button type="button" className="sport-sec" onClick={() => setTab(group)}><b>{group}</b><span>{games.length} ›</span></button>
            <div className="sport-row-scroll">
              {games.map((game) => (
                <Cover key={game.name} name={game.name} index={boardGames.findIndex((item) => item.name === game.name)} src={boardCovers[boardGames.findIndex((item) => item.name === game.name) % boardCovers.length]} vivid onClick={() => onPick(game.name, '入座', 1)} />
              ))}
            </div>
          </div>
        )
      })}
    </section>
  )
}

function LottoView({ onPick, onOpen }: { onPick: (match: string, pick: string, price: number) => void; onOpen: (key: MenuKey) => void }) {
  const [view, setView] = useState<(typeof lottoViews)[number]>('彩票大廳')
  const [cat, setCat] = useState<(typeof lottoCategories)[number]>('熱門')
  const cards = lottoGames.filter((item) => cat === '熱門' || item.groups.includes(cat))
  return (
    <section className="sport-lotto-hall">
      <HallTabs current="lotto" onOpen={onOpen} />
      <div className="sport-lotto-body">
        <div className="sport-lotto-cats">
          {lottoCategories.map((item) => (
            <button key={item} type="button" className={item === cat ? 'on' : ''} onClick={() => { setCat(item); setView('彩票大廳') }}>{item}</button>
          ))}
        </div>
        <div className="sport-lotto-main">
          <div className="sport-lotto-tabs">
            {lottoViews.map((item) => (
              <button key={item} type="button" className={item === view ? 'on' : ''} onClick={() => setView(item)}>{item}</button>
            ))}
          </div>
          {cat === '彩票規則' && view === '彩票大廳' ? (
            <article className="sport-lotto-note">
              <b>彩票規則</b>
              <p>開獎號碼、最高獎金與中獎人數都是示意資料，不會產生真實派彩。立刻投注只會把選項放進右側注單。</p>
            </article>
          ) : null}
          {view === '彩票大廳' && cat !== '彩票規則' ? (
            <div className="sport-lotto-grid">
              {cards.map((item) => (
                <article key={item.name} className="sport-lotto-card">
                  <i />
                  <img src={item.src} alt="" onError={(event) => { event.currentTarget.style.display = 'none' }} />
                  <div>
                    <b>{item.name}</b>
                    <span>最高獎金</span>
                    <strong>{item.prize}</strong>
                    <span>中獎人數{item.winners}人</span>
                    <button type="button" onClick={() => onPick(item.name, `第 ${item.issue} 期 立刻投注`, 1.96)}>立刻投注</button>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
          {view === '投注記錄' ? (
            <div className="sport-lotto-list">
              {lottoRecords.map((item) => (
                <article key={`${item.game}-${item.issue}`}>
                  <b>{item.game}</b>
                  <span>第 {item.issue} 期</span>
                  <span>{item.pick}</span>
                  <em>{item.amount}</em>
                  <span>{item.status}</span>
                </article>
              ))}
            </div>
          ) : null}
          {view === '開獎歷史' ? (
            <div className="sport-lotto-list">
              {lottoGames.map((item) => (
                <article key={item.name}>
                  <b>{item.name}</b>
                  <span>第 {item.issue} 期</span>
                  <div className="sport-lotto-balls">{item.balls.map((ball, index) => <i key={`${item.name}-${index}`}>{ball}</i>)}</div>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

function EsportView({ onPick }: { onPick: (match: string, pick: string, price: number) => void; onOpen: (key: MenuKey) => void }) {
  const [game, setGame] = useState<EsportGame | '全部'>('全部')
  const [board, setBoard] = useState<(typeof esportBoards)[number]['key']>('today')
  const [keyword, setKeyword] = useState('')
  const rows = esportMatches.filter((item) => {
    if (board === 'parlay' || board === 'outright' || board === 'result') return false
    if (game !== '全部' && item.game !== game) return false
    if (board === 'live' && item.board !== 'live') return false
    if (board === 'stream' && !item.stream) return false
    if (board === 'early' && item.board !== 'early') return false
    if (board === 'today' && item.board === 'early') return false
    const text = `${item.game}${item.league}${item.home}${item.away}`
    return text.includes(keyword.trim())
  })
  const blocks = board === 'today'
    ? [{ title: '滾球', rows: rows.filter((item) => item.board === 'live') }, { title: '即將開賽', rows: rows.filter((item) => item.board !== 'live') }]
    : [{ title: '', rows }]
  return (
    <section>
      <div className="sport-icon-tabs">
        <button type="button" className={game === '全部' ? 'on' : ''} onClick={() => setGame('全部')}><img src={esportIcons['全部']} alt="" />全部</button>
        {esportGames.map((item) => (
          <button key={item} type="button" className={item === game ? 'on' : ''} onClick={() => setGame(item)}>
            <img src={esportIcons[item]} alt="" />
            {item}
          </button>
        ))}
      </div>
      <div className="sport-switch">
        {esportBoards.map((item) => (
          <button key={item.key} type="button" className={item.key === board ? 'on' : ''} onClick={() => setBoard(item.key)}>
            {item.label}<em>{item.key === 'parlay' || item.key === 'outright' || item.key === 'result' ? 0 : esportMatches.filter((match) => item.key === 'today' ? match.board !== 'early' : item.key === 'live' ? match.board === 'live' : item.key === 'stream' ? match.stream : match.board === 'early').length}</em>
          </button>
        ))}
      </div>
      <input className="sport-search" value={keyword} placeholder="搜尋聯賽或隊名" onChange={(event) => setKeyword(event.target.value)} />
      {blocks.map((block) => block.rows.length ? (
        <div key={block.title || 'all'}>
          {block.title ? <div className="sport-sec"><b>{block.title}</b><span>{block.rows.length}</span></div> : null}
          {esportGames.map((name) => {
            const matches = block.rows.filter((item) => item.game === name)
            if (!matches.length) return null
            return (
              <section key={name} className="sport-esport-group">
                <header><i>{name.slice(0, 1)}</i><b>{name}</b></header>
                {matches.map((item) => {
                  const title = `${item.home} vs ${item.away}`
                  return (
                    <article key={item.id} className="sport-esport-match">
                      <p>{item.format} {item.map}<span>{item.league}</span></p>
                      {item.board === 'live' ? (
                        <div className="sport-esport-board">
                          <b>{item.home}</b><strong>{item.seriesHome}</strong><strong>{item.mapHome}</strong>
                          <span /><small>總局</small><small>{item.map}</small>
                          <b>{item.away}</b><strong>{item.seriesAway}</strong><strong>{item.mapAway}</strong>
                        </div>
                      ) : (
                        <div className="sport-esport-sides"><div><b>{item.home}</b><b>{item.away}</b></div><time>{item.start}</time></div>
                      )}
                      <div className="sport-pair">
                        <button type="button" className="sport-odd" onClick={() => onPick(title, `${item.home} 獨贏`, item.priceHome)}><span>主</span><b>{item.priceHome.toFixed(2)}</b></button>
                        <button type="button" className="sport-odd" onClick={() => onPick(title, `${item.away} 獨贏`, item.priceAway)}><span>客</span><b>{item.priceAway.toFixed(2)}</b></button>
                      </div>
                    </article>
                  )
                })}
              </section>
            )
          })}
        </div>
      ) : null)}
      {rows.length ? null : <p className="sport-empty">這個篩選沒有賽事。</p>}
    </section>
  )
}

function SlotView({ mode, onPick }: { mode: 'electronic' | 'slot' | 'jackpot'; onPick: (match: string, pick: string, price: number) => void }) {
  const [tab, setTab] = useState<(typeof slotHomeTabs)[number]>('主頁')
  const [vendor, setVendor] = useState<(typeof slotVendors)[number] | '全部'>('全部')
  const source = slotGames.filter((game) => vendor === '全部' || game.vendor === vendor)
  if (mode === 'jackpot') {
    const meters = jackpotMeters.filter((item) => vendor === '全部' || item.vendor === vendor)
    return (
      <section>
        <div className="sport-logos">
          <img src={jackpotLogo} alt="" />
          {slotVendorsLogos.map((src) => (
            <button key={src} type="button" onClick={() => setVendor('全部')}><img src={src} alt="" /></button>
          ))}
        </div>
        {meters.map((meter) => {
          const games = slotGames.filter((game) => game.vendor === meter.vendor && game.pool)
          return (
            <div key={meter.vendor}>
              <div className="sport-jackpot-meter">
                <b>{meter.vendor}</b>
                <span>獎池</span>
                <strong>{meter.amount}</strong>
              </div>
              <div className="sport-slot-row">
                {games.map((game) => (
                  <SlotCard key={game.name} game={game} index={slotGames.findIndex((item) => item.name === game.name)} src={slotCovers[slotGames.findIndex((item) => item.name === game.name) % slotCovers.length]} badge={game.rate ? `RTP ${game.rate}` : undefined} note={meter.amount} onClick={() => onPick(game.name, '旋轉', 1)} />
                ))}
              </div>
            </div>
          )
        })}
        <div className="sport-jackpot-wins">
          <b>獎池中獎名單</b>
          <ul>
            {jackpotWins.map((item) => (
              <li key={`${item.name}-${item.at}`}><span>{item.name}</span><em>{item.amount}</em><span>{item.at}</span></li>
            ))}
          </ul>
        </div>
      </section>
    )
  }
  const groups: SlotGroup[] = tab === '主頁' ? ['優惠', '推薦', '最受歡迎', '新遊戲', '熱賠率'] : [tab]
  return (
    <section>
      <div className="sport-toolbar">
        <div className="sport-icon-tabs">
          {slotHomeTabs.map((item) => (
            <button key={item} type="button" className={item === tab ? 'on' : ''} onClick={() => setTab(item)}>
              <i>{item.slice(0, 1)}</i>
              {item}
            </button>
          ))}
        </div>
        <div className="sport-vendors">
          <button type="button" className={vendor === '全部' ? 'on' : ''} onClick={() => setVendor('全部')}>全部</button>
          {slotVendorsLogos.map((src) => (
            <button key={src} type="button" onClick={() => setVendor('全部')}><img src={src} alt="" /></button>
          ))}
        </div>
      </div>
      {groups.map((group) => {
        const games = source.filter((game) => game.groups.includes(group))
        if (!games.length) return null
        return (
          <div key={group}>
            <div className="sport-sec"><b>{group}</b><span>{games.length} ›</span></div>
            <div className="sport-slot-row">
              {games.map((game) => (
                <SlotCard key={game.name} game={game} index={slotGames.findIndex((item) => item.name === game.name)} src={slotCovers[slotGames.findIndex((item) => item.name === game.name) % slotCovers.length]} badge={group === '最受歡迎' ? game.plays : group === '新遊戲' ? 'NEW' : group === '熱賠率' ? game.rate : undefined} onClick={() => onPick(game.name, '旋轉', 1)} />
              ))}
            </div>
          </div>
        )
      })}
    </section>
  )
}

function SlotCard({ game, index, badge, note, src, onClick }: { game: (typeof slotGames)[number]; index: number; badge?: string; note?: string; src?: string; onClick: () => void }) {
  return (
    <button type="button" className="sport-slot-card" onClick={onClick}>
      <span className={`sport-slot-art a${index % 5}`}>
        {src ? <img src={src} alt="" /> : game.name.replace(/^曜博/, '').slice(0, 2)}
        {badge ? <i>{badge}</i> : null}
        {note ? <b>{note}</b> : null}
      </span>
      <em>{game.name.replace(/^曜博/, '')}</em>
      <small>{game.vendor}</small>
    </button>
  )
}

function FunView({ onOpen }: { onOpen: (key: MenuKey) => void }) {
  const entries: { key: MenuKey; label: string; count: string }[] = [
    { key: 'dealer', label: '真人', count: `${dealerTables.length} 桌` },
    { key: 'esport', label: '電競', count: `${esportMatches.length} 場` },
    { key: 'board', label: '棋牌', count: `${boardGames.length} 款` },
    { key: 'lotto', label: '彩票', count: `${lottoGames.length} 種` },
    { key: 'electronic', label: '電子', count: `${slotGames.length} 款` },
    { key: 'slot', label: '老虎機', count: `${slotGames.length} 款` },
    { key: 'jackpot', label: '獎池', count: '¥1,280,000' },
  ]
  return (
    <section className="sport-hall-entry">
      {entries.map((item, index) => (
        <button key={item.key} type="button" onClick={() => onOpen(item.key)}>
          <span className={`sport-cover-art a${index % 5}`}>{item.label.slice(0, 1)}</span>
          <b>{item.label}</b>
          <span>{item.count}</span>
        </button>
      ))}
    </section>
  )
}

function LiveView({ live, onPick }: { live: Fixture[]; onPick: (match: string, pick: string, price: number) => void }) {
  const [keyword, setKeyword] = useState('')
  const rows = live.filter((item) => !keyword.trim() || `${item.league}${item.home}${item.away}`.includes(keyword.trim()))
  return (
    <section>
      <input className="sport-search" value={keyword} placeholder="搜尋聯賽或隊名" onChange={(event) => setKeyword(event.target.value)} />
      <div className="sport-board">
        <div className="sport-board-row sport-board-head">
          <div className="sport-board-side"><b>直播</b></div>
          {['讓球', '大小', '獨贏', '主隊進球大小', '客隊進球大小', '雙方進球'].map((label) => <div key={label} className="sport-market-title">{label}</div>)}
        </div>
        {rows.map((item) => {
          const title = `${item.home} vs ${item.away}`
          const draw = item.money.draw
          const homeLine = item.sport === '籃球' ? '110.5' : '1.5'
          const awayLine = item.sport === '籃球' ? '108.5' : '0.5'
          const bothYes = Number((item.money.draw ? Math.min(item.money.draw + 0.15, 3.4) : 1.72).toFixed(2))
          const bothNo = Number((item.money.home > item.money.away ? 1.48 : 1.86).toFixed(2))
          return (
            <article key={item.id} className="sport-board-row">
              <div className="sport-board-side sport-teams">
                <time>{item.minute}</time>
                <b>{item.home}</b>
                <b>{item.away}</b>
                <em>{item.score} · {item.league}</em>
              </div>
              <div className="sport-market-col">
                <button type="button" className="sport-odd stack" onClick={() => onPick(title, `讓球 ${item.home} ${item.handicap.line}`, item.handicap.home)}><span>{item.handicap.line}</span><b>{item.handicap.home.toFixed(2)}</b></button>
                <button type="button" className="sport-odd stack" onClick={() => onPick(title, `讓球 ${item.away} ${flipLine(item.handicap.line)}`, item.handicap.away)}><span>{flipLine(item.handicap.line)}</span><b>{item.handicap.away.toFixed(2)}</b></button>
              </div>
              <div className="sport-market-col">
                <button type="button" className="sport-odd stack" onClick={() => onPick(title, `大 ${item.total.line}`, item.total.over)}><span>大 {item.total.line}</span><b>{item.total.over.toFixed(2)}</b></button>
                <button type="button" className="sport-odd stack" onClick={() => onPick(title, `小 ${item.total.line}`, item.total.under)}><span>小 {item.total.line}</span><b>{item.total.under.toFixed(2)}</b></button>
              </div>
              <div className="sport-market-col">
                <button type="button" className="sport-odd stack" onClick={() => onPick(title, `${item.home} 獨贏`, item.money.home)}><span>主</span><b>{item.money.home.toFixed(2)}</b></button>
                <button type="button" className="sport-odd stack" onClick={() => onPick(title, `${item.away} 獨贏`, item.money.away)}><span>客</span><b>{item.money.away.toFixed(2)}</b></button>
                {draw ? <button type="button" className="sport-odd stack" onClick={() => onPick(title, '和局', draw)}><span>和</span><b>{draw.toFixed(2)}</b></button> : null}
              </div>
              <div className="sport-market-col">
                <button type="button" className="sport-odd stack" onClick={() => onPick(title, `主隊進球 大 ${homeLine}`, Number((item.total.over + 0.05).toFixed(2)))}><span>大 {homeLine}</span><b>{(item.total.over + 0.05).toFixed(2)}</b></button>
                <button type="button" className="sport-odd stack" onClick={() => onPick(title, `主隊進球 小 ${homeLine}`, Number((item.total.under - 0.05).toFixed(2)))}><span>小 {homeLine}</span><b>{(item.total.under - 0.05).toFixed(2)}</b></button>
              </div>
              <div className="sport-market-col">
                <button type="button" className="sport-odd stack" onClick={() => onPick(title, `客隊進球 大 ${awayLine}`, Number((item.total.over - 0.03).toFixed(2)))}><span>大 {awayLine}</span><b>{(item.total.over - 0.03).toFixed(2)}</b></button>
                <button type="button" className="sport-odd stack" onClick={() => onPick(title, `客隊進球 小 ${awayLine}`, Number((item.total.under + 0.03).toFixed(2)))}><span>小 {awayLine}</span><b>{(item.total.under + 0.03).toFixed(2)}</b></button>
              </div>
              <div className="sport-market-col">
                <button type="button" className="sport-odd stack" onClick={() => onPick(title, '雙方進球 是', bothYes)}><span>是</span><b>{bothYes.toFixed(2)}</b></button>
                <button type="button" className="sport-odd stack" onClick={() => onPick(title, '雙方進球 不是', bothNo)}><span>不是</span><b>{bothNo.toFixed(2)}</b></button>
              </div>
            </article>
          )
        })}
      </div>
      {rows.length ? null : <p className="sport-empty">沒有符合的直播。</p>}
    </section>
  )
}

function SupportView() {
  const [lines, setLines] = useState([{ from: '客服', text: '曜博示意客服。可點左邊的問題，或自己輸入。' }])
  const [text, setText] = useState('')
  function send(value = text) {
    const next = value.trim()
    if (!next) return
    const known = supportFaqs.find((item) => item.q === next)
    setLines((current) => [...current, { from: '我', text: next }, { from: '客服', text: known?.a ?? '已收到。這則回覆是示意，不會轉給真人客服。' }])
    setText('')
  }
  return (
    <section className="sport-live-layout">
      <div className="sport-panel">
        <img className="sport-cs-logo" src={serviceLogo} alt="" />
        <h2 className="sport-page-title">7x24客服</h2>
        <p>Hi，尊敬的用戶。歡迎來到客服中心。</p>
        <h2 className="sport-page-title">常見問題</h2>
        {supportFaqs.map((item) => <button key={item.q} type="button" className="sport-live-row" onClick={() => send(item.q)}>{item.q}</button>)}
      </div>
      <div className="sport-panel sport-chat">
        <h2 className="sport-page-title">客服</h2>
        {lines.map((line, index) => <p key={index}><b>{line.from}</b> {line.text}</p>)}
        <div className="sport-form">
          <Input value={text} placeholder="輸入訊息" onChange={(event) => setText(event.target.value)} onPressEnter={() => send()} />
          <Button type="primary" onClick={() => send()}>送出</Button>
        </div>
      </div>
    </section>
  )
}

function PromoView() {
  const [tab, setTab] = useState<(typeof promoTabs)[number]>('全部')
  const [open, setOpen] = useState<string | null>(null)
  const featured = promos.filter((item) => item.hot)
  const groups = tab === '全部' ? promoTabs.filter((item) => item !== '全部') : [tab]
  return (
    <section className="sport-promo">
      <div className="sport-pills">
        {promoTabs.map((item) => (
          <button key={item} type="button" className={item === tab ? 'on' : ''} onClick={() => setTab(item)}>{item}</button>
        ))}
      </div>
      {tab === '全部' ? (
        <div className="sport-promo-banner">
          {featured.map((item, index) => (
            <button key={item.title} type="button" className="sport-banner" onClick={() => setOpen(item.title)}>
              <img src={promoBanners[index % promoBanners.length]} alt="" />
              <b>{item.title}</b>
              <em>活動進行中</em>
            </button>
          ))}
        </div>
      ) : null}
      {groups.map((group) => {
        const rows = promos.filter((item) => group === '最受歡迎的' ? item.hot : item.tab === group)
        if (!rows.length) return null
        return (
          <div key={group} className="sport-menu-card">
            <header>{group}</header>
            {rows.map((item, index) => (
              <div key={item.title} className="sport-promo-row">
                <img src={promoBanners[index % promoBanners.length]} alt="" />
                <div>
                  <b>{item.title}</b>
                  <span>{open === item.title ? item.rule : item.period}</span>
                </div>
                <button type="button" onClick={() => setOpen(open === item.title ? null : item.title)}>{open === item.title ? '收起' : '詳情'}</button>
              </div>
            ))}
          </div>
        )
      })}
    </section>
  )
}

function MineView({ balance, onOpen }: { balance: number; onOpen: (key: MenuKey) => void }) {
  const groups: { title: string; items: { label: string; value?: string; key?: MenuKey; tone: number }[] }[] = [
    {
      title: '常用功能',
      items: [
        { label: '投注記錄', key: 'betRecord', tone: 0 },
        { label: '優惠活動', key: 'promo', tone: 1 },
        { label: '卡券中心', value: '示意', tone: 2 },
        { label: '分享賺錢', value: '示意', tone: 3 },
        { label: '廣場', value: '示意', tone: 4 },
        { label: '賽果查詢', value: '示意', tone: 5 },
      ],
    },
    {
      title: '遊戲設置',
      items: [
        { label: '賠率設置', value: '歐洲盤', tone: 0 },
        { label: '賽事設置', value: '現場比分', tone: 1 },
        { label: '頁面設計', value: '國際', tone: 2 },
        { label: '盤口展示', value: '默認版（精選玩法）', tone: 3 },
      ],
    },
    {
      title: '系統設置',
      items: [
        { label: '語言變更', value: '繁體中文', tone: 0 },
        { label: '時區切換', value: 'GMT+08:00', tone: 1 },
        { label: '日夜切換', value: '淺色', tone: 2 },
      ],
    },
    {
      title: '幫助',
      items: [
        { label: '7x24客服', key: 'support', tone: 0 },
        { label: '玩法教程', value: '示意', tone: 1 },
        { label: '玩法規則', value: '示意', tone: 2 },
        { label: '規則與條款', value: '示意', tone: 3 },
        { label: '商務合作', value: '示意', tone: 4 },
        { label: '關於我們', value: '示意', tone: 5 },
      ],
    },
  ]
  return (
    <section className="sport-member">
      <div className="sport-profile">
        <div className="sport-profile-top">
          <span className="sport-avatar">曜</span>
          <div>
            <b>曜博會員</b>
            <span>會員識別碼 YB100281</span>
          </div>
        </div>
        <div className="sport-profile-money">
          <strong>{money(balance)}</strong>
          <em>VIP3</em>
        </div>
        <div className="sport-profile-actions">
          <button type="button" onClick={() => onOpen('deposit')}>充值</button>
          <button type="button" onClick={() => onOpen('withdraw')}>提現</button>
          <button type="button" onClick={() => onOpen('vip')}>VIP</button>
          <button type="button" onClick={() => onOpen('promo')}>紅利</button>
        </div>
      </div>
      {groups.map((group) => (
        <div key={group.title} className="sport-menu-card">
          <header>{group.title}<i /></header>
          {group.items.map((item) => (
            <button key={`${group.title}-${item.label}`} type="button" className="sport-row" onClick={() => item.key ? onOpen(item.key) : toast(`${item.label}是示意資料`)}>
              <i className={`sport-ico c${item.tone}`}>{item.label.slice(0, 1)}</i>
              <b>{item.label}</b>
              <span>{item.value ?? ''}</span>
              <em />
            </button>
          ))}
        </div>
      ))}
      <div className="sport-partners">
        {partners.map((src) => <img key={src} src={src} alt="" />)}
      </div>
    </section>
  )
}

function CashView({ kind, balance, ledger, onMoney }: { kind: '充值' | '提現'; balance: number; ledger: LedgerRow[]; onMoney: (kind: '充值' | '提現', channel: string, amount: number) => void }) {
  const [channel, setChannel] = useState(channels[0].name)
  const [amount, setAmount] = useState<number | null>(100)
  const rows = ledger.filter((row) => row.kind === kind)
  return (
    <section className="sport-live-layout">
      <div className="sport-panel sport-form">
        <h2 className="sport-page-title">{kind}</h2>
        <p>可用餘額 {money(balance)}{kind === '提現' ? ' · 未完成流水 ¥12,000' : ''}</p>
        {channels.map((item) => (
          <button key={item.name} type="button" className={channel === item.name ? 'sport-channel on' : 'sport-channel'} onClick={() => setChannel(item.name)}>
            <b>{item.name}</b>
            <span>限額 {item.limit} · {item.eta}</span>
          </button>
        ))}
        <div className="sport-num">
          {amounts.map((item) => <button key={item} type="button" className={amount === item ? 'on' : ''} onClick={() => setAmount(item)}>{item}</button>)}
        </div>
        <InputNumber min={1} value={amount} onChange={setAmount} style={{ width: '100%' }} />
        <Button type="primary" onClick={() => amount && amount > 0 ? onMoney(kind, channel, amount) : toast('請填大於 0 的金額')}>送出{kind}</Button>
      </div>
      <div className="sport-panel">
        <h2 className="sport-page-title">最近{kind}</h2>
        {rows.length ? rows.map((row) => (
          <div key={row.id} className="sport-ledger"><div><b>{row.title}</b><span>{row.at}</span></div><em>{money(row.amount)}</em></div>
        )) : <p className="sport-empty">還沒有{kind}紀錄。</p>}
      </div>
    </section>
  )
}

function VipView() {
  const [current, setCurrent] = useState('VIP3')
  const level = vipLevels.find((item) => item.name === current) ?? vipLevels[3]
  return (
    <section className="sport-vip-page">
      <div className="sport-vip-hero">
        <span>目前等級</span>
        <b>VIP3</b>
        <p>有效投注 ¥620,000</p>
        <div className="sport-vip-bar"><i /></div>
        <em>距離 VIP4 還差 ¥180,000</em>
      </div>
      <div className="sport-pills">
        {vipLevels.map((item) => (
          <button key={item.name} type="button" className={item.name === current ? 'on' : ''} onClick={() => setCurrent(item.name)}>{item.name}</button>
        ))}
      </div>
      <div className="sport-menu-card">
        <header>{level.name} 權益</header>
        {[
          ['升級所需有效投注', level.need],
          ['返水', level.rebate],
          ['每日提現', level.daily],
          ['生日禮', level.birthday === '無' ? '無' : `¥${level.birthday}`],
          ['晉級禮', level.upgrade === '無' ? '無' : `¥${level.upgrade}`],
        ].map(([label, value]) => (
          <div key={label} className="sport-row sport-vip-row">
            <b>{label}</b>
            <span>{value}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function LedgerView({ title, kind, ledger }: { title: string; kind: 'betRecord' | 'fundRecord'; ledger: LedgerRow[] }) {
  const [status, setStatus] = useState<'全部' | '未結算' | '已結算' | '已取消'>('全部')
  if (kind === 'fundRecord') {
    const rows = ledger.filter((row) => row.kind !== '投注')
    return (
      <section className="sport-panel">
        <h2 className="sport-page-title">{title}</h2>
        {rows.map((row) => (
          <div key={row.id} className="sport-ledger"><div><b>{row.kind} · {row.title}</b><span>{row.at}</span></div><em>{money(row.amount)}</em></div>
        ))}
      </section>
    )
  }
  const rows = seedBets.filter((row) => status === '全部' || row.status === status)
  return (
    <section>
      <h2 className="sport-page-title">{title}</h2>
      <Chips items={['全部', '未結算', '已結算', '已取消'] as const} value={status} onChange={setStatus} />
      <div className="sport-panel">
        {ledger.filter((row) => row.kind === '投注').map((row) => (
          <div key={row.id} className="sport-ledger"><div><b>{row.title}</b><span>{row.at} · 未結算</span></div><em>{money(row.amount)}</em></div>
        ))}
        {rows.map((row) => (
          <div key={row.id} className="sport-ledger">
            <div><b>{row.title}</b><span>{row.at} · 本金 {money(row.stake)} · {row.odds.toFixed(2)} · {row.status}</span></div>
            <em>{row.result}</em>
          </div>
        ))}
      </div>
    </section>
  )
}

function vendorOf(name: string) {
  const index = Math.max(0, boardGames.findIndex((game) => game.name === name))
  return vendors[(index % (vendors.length - 1)) + 1]
}

function counts(road: string) {
  const map = new Map<string, number>()
  for (const mark of road) map.set(mark, (map.get(mark) ?? 0) + 1)
  return [...map]
}

function roadColumns(road: string) {
  const columns: string[][] = []
  for (const mark of road) {
    const last = columns[columns.length - 1]
    if (!last || last[0] !== mark || last.length >= 6) columns.push([mark])
    else last.push(mark)
  }
  return columns
}

function BigRoad({ road }: { road: string }) {
  return (
    <div className="sport-bigroad">
      {roadColumns(road).map((column, index) => (
        <span key={index}>{column.map((mark, markIndex) => <i key={markIndex} className={`bead-${mark}`} />)}</span>
      ))}
    </div>
  )
}

function Cover({ name, index, note, vivid, src, onClick }: { name: string; index: number; note?: string; vivid?: boolean; src?: string; onClick: () => void }) {
  const label = name.replace(/^曜博/, '')
  return (
    <button type="button" className="sport-cover" onClick={onClick}>
      <span className={`sport-cover-art${vivid ? ' vivid' : ''} a${index % 5}`}>{src ? <img src={src} alt="" /> : label.slice(0, 2)}</span>
      <em>{label}</em>
      {note ? <small>{note}</small> : null}
    </button>
  )
}

function flipLine(line: string) {
  if (line.startsWith('+')) return line.replace('+', '-')
  if (line.startsWith('-')) return `+${line.slice(1)}`
  return line
}
