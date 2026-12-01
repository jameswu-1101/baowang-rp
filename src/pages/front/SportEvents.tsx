import { Button, Drawer, InputNumber } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { bannerVideo, bannerVideoLg, logoUrl, stars } from '../../front/cdn'
import { fixtures, outrights, sports, type Board, type Fixture, type SlipItem, type SportName } from '../../front/events'

const sportNavs: { label: string; board: Board | null }[] = [
  { label: '聯賽', board: 'today' },
  { label: '滾球', board: 'live' },
  { label: '即將', board: 'today' },
  { label: '早盤', board: 'early' },
  { label: '串場', board: null },
  { label: '冠軍', board: 'outright' },
  { label: '回放', board: null },
]
import { isSportMenu, menu, type MenuKey } from '../../front/menu'
import { MenuIcon } from './icons'
import { SectionView, type LedgerRow } from './Sections'
import { money, nowText, toast } from '../../state'

const balanceStart = 12840.5

export function SportEvents() {
  const navigate = useNavigate()
  const narrow = useNarrow()
  const [board, setBoard] = useState<Board>('today')
  const [nav, setNav] = useState('即將')
  const [menuKey, setMenuKey] = useState<MenuKey>('home')
  const [collapsed, setCollapsed] = useState(false)
  const [keyword, setKeyword] = useState('')
  const [ledger, setLedger] = useState<LedgerRow[]>([
    { id: 'R1', kind: '充值', title: '銀行轉帳（示意）', amount: 3000, at: '2026-11-23 08:12' },
    { id: 'R2', kind: '投注', title: '英超 曼城 讓分', amount: -100, at: '2026-11-23 21:10' },
  ])
  const [slip, setSlip] = useState<SlipItem[]>([])
  const [stake, setStake] = useState<number | null>(100)
  const [balance, setBalance] = useState(balanceStart)
  const [slipOpen, setSlipOpen] = useState(false)
  const [placed, setPlaced] = useState(0)
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({ 體育: true, 娛樂: true, 電子: true })
  const [chat, setChat] = useState('')
  const [lines, setLines] = useState<string[]>([])

  const text = keyword.trim().toLowerCase()
  const sport: SportName | '全部' = sports.includes(menuKey as SportName) ? menuKey as SportName : '全部'
  const bySport = (item: { sport: SportName }) => sport === '全部' || item.sport === sport
  const byText = (value: string) => !text || value.toLowerCase().includes(text)
  const upcoming = fixtures.filter((item) => item.board !== 'live' && bySport(item) && byText(`${item.home}${item.away}${item.league}`))
  const live = fixtures.filter((item) => item.board === 'live' && bySport(item) && byText(`${item.home}${item.away}${item.league}`))
  const listed = fixtures.filter((item) => (menuKey === 'hot' ? item.hot : item.board === board) && bySport(item) && byText(`${item.home}${item.away}${item.league}`))
  const listedOutrights = outrights.filter((item) => bySport(item) && byText(`${item.title}${item.league}`))
  const groups = useMemo(() => groupBy(listed, (item) => item.league), [listed])
  const spotlight = live[0]
  const stage = menuKey === 'dealer'
    ? { kind: 'dealer', title: '曜博百家樂', meta: '莊 7 · 閒 4' }
    : menuKey === 'board' || menuKey === 'slot' || menuKey === 'electronic' || menuKey === 'jackpot' || menuKey === 'fun'
      ? { kind: 'game', title: '遊戲畫面', meta: '示意，不接第三方' }
      : { kind: 'pitch', title: spotlight ? `${spotlight.home} ${spotlight.score ?? ''} ${spotlight.away}` : '曜博體育', meta: spotlight ? `${spotlight.league} · ${spotlight.minute}` : '暫無滾球' }

  function count(nextBoard: Board) {
    if (nextBoard === 'outright') return outrights.filter(bySport).length
    return fixtures.filter((item) => item.board === nextBoard && bySport(item)).length
  }

  function toggle(item: SlipItem) {
    setSlip((current) => current.some((pick) => pick.key === item.key) ? current.filter((pick) => pick.key !== item.key) : [...current, item])
  }

  function submit() {
    if (!slip.length) {
      toast('請先點選賠率')
      return
    }
    if (!stake || stake <= 0) {
      toast('請填大於 0 的金額')
      return
    }
    const total = stake * slip.length
    if (total > balance) {
      toast('示意餘額不足')
      return
    }
    setBalance((value) => Number((value - total).toFixed(2)))
    setPlaced((value) => value + slip.length)
    setLedger((rows) => [
      ...slip.map((item, index) => ({ id: `B${Date.now()}${index}`, kind: '投注' as const, title: `${item.match} ${item.pick}`, amount: -(stake || 0), at: nowText() })),
      ...rows,
    ])
    setSlip([])
    setSlipOpen(false)
    toast(`已送出 ${slip.length} 筆示意注單，共 ${money(total)}`)
  }

  const slipPanel = (
    <SlipPanel slip={slip} stake={stake} balance={balance} placed={placed} onStake={setStake} onRemove={(key) => setSlip((current) => current.filter((item) => item.key !== key))} onSubmit={submit} />
  )

  return (
    <div className="sport">
      <header className="sport-top">
        <button type="button" className="sport-logo" onClick={() => navigate('/')}><img src={logoUrl} alt="曜博" /></button>
        <div className="sport-account">
          <button type="button" className="sport-iconbtn" aria-label="通知" onClick={() => toast('沒有新通知')}>
            <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M12 3a5 5 0 0 0-5 5v2.2L5.3 13a1 1 0 0 0 .8 1.6h11.8a1 1 0 0 0 .8-1.6L17 10.2V8a5 5 0 0 0-5-5Zm0 18a2.5 2.5 0 0 0 2.4-2h-4.8A2.5 2.5 0 0 0 12 21Z" /></svg>
          </button>
          <button type="button" className="sport-iconbtn" aria-label="客服" onClick={() => setMenuKey('support')}>
            <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M12 4a8 8 0 0 0-8 8v5a2 2 0 0 0 2 2h2v-6H6v-1a6 6 0 1 1 12 0v1h-2v6h2a2 2 0 0 0 2-2v-5a8 8 0 0 0-8-8Z" /></svg>
          </button>
          <button type="button" className="sport-balance" onClick={() => setMenuKey('mine')}>{money(balance)}</button>
          <button type="button" className="sport-avatar" onClick={() => setMenuKey('mine')}>曜</button>
        </div>
      </header>
      <div className={collapsed && !narrow ? 'sport-frame is-collapsed' : 'sport-frame'}>
        <nav className="sport-rail">
          <button type="button" className={menuKey === 'home' ? 'on' : ''} onClick={() => setMenuKey('home')}>
            <MenuIcon name="home" />
            <span className="sport-label">首頁</span>
          </button>
          {(['體育', '娛樂', '電子'] as const).map((group) => {
            const header = menu.find((item) => item.group === group && (item.key === 'sport' || item.key === 'fun' || item.key === 'electronic'))
            if (!header) return null
            const children = menu.filter((item) => item.group === group && item.key !== header.key)
            const open = narrow || openGroups[group]
            return (
              <div key={group} className="sport-branch-wrap">
                <div className="sport-branch">
                  <button type="button" className={menuKey === header.key ? 'on' : ''} onClick={() => setMenuKey(header.key)}>
                    <MenuIcon name={header.key} />
                    <span className="sport-label">{header.label}</span>
                  </button>
                  {narrow ? null : (
                    <button type="button" className="sport-chevron" aria-label={open ? '收合' : '展開'} onClick={() => setOpenGroups((current) => ({ ...current, [group]: !current[group] }))}>
                      <span className={open ? 'sport-caret up' : 'sport-caret'} />
                    </button>
                  )}
                </div>
                {open ? children.map((item) => (
                  <button key={item.key} type="button" className={menuKey === item.key ? 'on sport-child' : 'sport-child'} onClick={() => setMenuKey(item.key)}>
                    <MenuIcon name={String(item.key)} />
                    <span className="sport-label">{item.label}</span>
                  </button>
                )) : null}
              </div>
            )
          })}
          {menu.filter((item) => !item.group && item.key !== 'home').map((item) => (
            <button key={item.key} type="button" className={menuKey === item.key ? 'on' : ''} onClick={() => setMenuKey(item.key)}>
              <MenuIcon name={item.key} />
              <span className="sport-label">{item.label}</span>
            </button>
          ))}
          <button type="button" className="sport-fold" onClick={() => setCollapsed((value) => !value)}>
            <MenuIcon name="default" />
            <span className="sport-label">{collapsed ? '展開側邊欄' : '收合側邊欄'}</span>
          </button>
        </nav>
        <main>
          {narrow && isSportMenu(menuKey) ? (
            <div className="sport-sportbar">
              <button type="button" className={menuKey === 'hot' ? 'on' : ''} onClick={() => setMenuKey('hot')}><MenuIcon name="hot" /><span>熱門</span></button>
              {sports.map((name) => (
                <button key={name} type="button" className={menuKey === name ? 'on' : ''} onClick={() => setMenuKey(name)}><MenuIcon name={name} /><span>{name}</span></button>
              ))}
              <button type="button" className={menuKey === 'live' ? 'on' : ''} onClick={() => setMenuKey('live')}><MenuIcon name="live" /><span>直播</span></button>
            </div>
          ) : null}
          {isSportMenu(menuKey) ? (
          menuKey === 'home' ? (
            <HomeFeed upcoming={upcoming} live={live} hot={fixtures.filter((item) => item.hot && item.board !== 'live' && byText(`${item.home}${item.away}${item.league}`))} board={board} slip={slip} onToggle={toggle} onStar={setKeyword} />
          ) : (
          <>
          <div className="sport-cards">
            {upcoming.slice(0, 8).map((item) => <UpcomingCard key={item.id} item={item} slip={slip} onToggle={toggle} />)}
          </div>
          <div className="sport-switch">
            {sportNavs.map((item) => (
              <button key={item.label} type="button" className={nav === item.label ? 'on' : ''} onClick={() => { setNav(item.label); if (item.board) setBoard(item.board) }}>
                {item.label}{item.board ? <em>{count(item.board)}</em> : null}
              </button>
            ))}
            <input value={keyword} placeholder="搜尋聯賽或隊名" onChange={(event) => setKeyword(event.target.value)} />
          </div>
          {nav === '串場' || nav === '回放' ? <Empty text="暫無盤口" /> : board === 'outright' ? (
            listedOutrights.length ? listedOutrights.map((item) => (
              <section key={item.id} className="sport-league">
                <header>{item.league} · {item.title}</header>
                <div className="sport-outright">
                  {item.options.map((option) => (
                    <OddButton key={option.id} selected={slip.some((pick) => pick.key === option.id)} label={option.name} price={option.price} onClick={() => toggle({ key: option.id, match: item.title, pick: option.name, price: option.price })} />
                  ))}
                </div>
              </section>
            )) : <Empty text="暫無盤口" />
          ) : <LeagueBoards groups={groups} slip={slip} onToggle={toggle} />}
          </>
          )
          ) : (
            <SectionView
              menuKey={menuKey}
              live={live}
              ledger={ledger}
              balance={balance}
              onOpen={setMenuKey}
              onPick={(match, pick, price) => toggle({ key: `${match}:${pick}`, match, pick, price })}
              onMoney={(kind, channel, amount) => {
                if (kind === '提現' && amount > balance) {
                  toast('示意餘額不足')
                  return
                }
                setBalance((value) => Number((value + (kind === '充值' ? amount : -amount)).toFixed(2)))
                setLedger((rows) => [{ id: `C${Date.now()}`, kind, title: channel, amount: kind === '充值' ? amount : -amount, at: nowText() }, ...rows])
                toast(`已送出${kind} ${money(amount)}`)
              }}
            />
          )}
        </main>
        <aside className="sport-side">
          <div className="sport-broadcast">
            <div className={`sport-screen ${stage.kind}`}>
              <b>{stage.title}</b>
              <span>{stage.meta}</span>
            </div>
          </div>
          <div className="sport-chatbox">
            {lines.length ? lines.map((line, index) => <p key={`${line}-${index}`} className="sport-chat-line">{line}</p>) : <div className="sport-chat-empty">暫時沒有對話</div>}
            <form className="sport-chat-form" onSubmit={(event) => {
              event.preventDefault()
              const next = chat.trim()
              if (!next) return
              setLines((current) => [...current, next])
              setChat('')
            }}>
              <input value={chat} placeholder="登入後才能發言" onChange={(event) => setChat(event.target.value)} />
              <button type="submit">送出</button>
            </form>
          </div>
          {slip.length ? <div className="sport-slip">{slipPanel}</div> : null}
        </aside>
      </div>
      {narrow ? (
        <>
          {slip.length ? (
            <button type="button" className="sport-slip-bar" onClick={() => setSlipOpen(true)}>
              注單 {slip.length} 筆 · 返還 {money((stake || 0) * slip.reduce((sum, item) => sum + item.price, 0))}
            </button>
          ) : null}
          <nav className="sport-tabbar">
            <button type="button" className={['fun', 'dealer', 'esport', 'board', 'lotto'].includes(menuKey) ? 'on' : ''} onClick={() => setMenuKey('fun')}>
              <span className="sport-tab-spade"><i /></span>
            </button>
            <button type="button" className={isSportMenu(menuKey) && menuKey !== 'live' && board !== 'live' ? 'on' : ''} onClick={() => { if (!isSportMenu(menuKey) || menuKey === 'live') setMenuKey('home'); setBoard('today'); setNav('即將') }}>
              <MenuIcon name="sport" /><span>體育</span>
            </button>
            <button type="button" className={isSportMenu(menuKey) && menuKey !== 'live' && board === 'live' ? 'on' : ''} onClick={() => { if (!isSportMenu(menuKey) || menuKey === 'live') setMenuKey('home'); setBoard('live'); setNav('滾球') }}>
              <MenuIcon name="live" /><span>滾球</span>
            </button>
            <button type="button" className={menuKey === 'electronic' || menuKey === 'slot' || menuKey === 'jackpot' ? 'on' : ''} onClick={() => setMenuKey('electronic')}>
              <MenuIcon name="electronic" /><span>電子</span>
            </button>
            <button type="button" className={['mine', 'deposit', 'withdraw', 'vip', 'betRecord', 'fundRecord'].includes(menuKey) ? 'on' : ''} onClick={() => setMenuKey('mine')}>
              <MenuIcon name="mine" /><span>我的</span>
            </button>
          </nav>
        </>
      ) : null}
      {narrow ? <Drawer title="注單" placement="bottom" height="78%" destroyOnClose open={slipOpen} onClose={() => setSlipOpen(false)}>{slipPanel}</Drawer> : null}
    </div>
  )
}

function UpcomingCard({ item, slip, onToggle }: { item: Fixture; slip: SlipItem[]; onToggle: (item: SlipItem) => void }) {
  const title = `${item.home} vs ${item.away}`
  return (
    <article className="sport-card">
      <header><span>{item.league}</span><span>{item.start}</span></header>
      <b>{item.home}</b>
      <b>{item.away}</b>
      <div className="sport-pair">
        <OddButton selected={slip.some((pick) => pick.key === `${item.id}:hh`)} label={item.handicap.line} price={item.handicap.home} onClick={() => onToggle({ key: `${item.id}:hh`, match: title, pick: `讓分 ${item.home} ${item.handicap.line}`, price: item.handicap.home })} />
        <OddButton selected={slip.some((pick) => pick.key === `${item.id}:ha`)} label={flipLine(item.handicap.line)} price={item.handicap.away} onClick={() => onToggle({ key: `${item.id}:ha`, match: title, pick: `讓分 ${item.away} ${flipLine(item.handicap.line)}`, price: item.handicap.away })} />
      </div>
    </article>
  )
}

const marketNames = ['讓球', '大小', '獨贏', '主隊進球大小', '客隊進球大小', '雙方進球']

function LeagueBoards({ groups, slip, onToggle }: { groups: [string, Fixture[]][]; slip: SlipItem[]; onToggle: (item: SlipItem) => void }) {
  if (!groups.length) return <Empty text="暫無盤口" />
  return groups.map(([name, rows]) => (
    <section key={name} className="sport-league">
      <div className="sport-board">
        <div className="sport-board-row sport-board-head">
          <div className="sport-board-side"><b>{name}</b><span>{rows.length}</span></div>
          {marketNames.map((label) => <div key={label} className="sport-market-title">{label}</div>)}
        </div>
        {rows.map((item) => <MatchRow key={item.id} item={item} slip={slip} onToggle={onToggle} />)}
      </div>
    </section>
  ))
}

function HomeFeed({ upcoming, live, hot, board, slip, onToggle, onStar }: { upcoming: Fixture[]; live: Fixture[]; hot: Fixture[]; board: Board; slip: SlipItem[]; onToggle: (item: SlipItem) => void; onStar: (name: string) => void }) {
  const liveGroups = groupBy(live, (item) => item.league)
  return (
    <>
      <div className="sport-cards">
        {upcoming.slice(0, 8).map((item) => <UpcomingCard key={item.id} item={item} slip={slip} onToggle={onToggle} />)}
      </div>
      <video className="sport-banner-video" muted autoPlay loop playsInline>
        <source src={bannerVideoLg} media="(min-width: 1101px)" type="video/mp4" />
        <source src={bannerVideo} type="video/mp4" />
      </video>
      <div className="sport-feed-title"><b>球星</b><span>{stars.length}</span></div>
      <div className="sport-stars">
        {stars.map((item) => (
          <button key={item.name} type="button" onClick={() => onStar(item.name)}>
            <img src={item.src} alt="" />
            <span>{item.name}</span>
          </button>
        ))}
      </div>
      <div className="sport-feed-title"><b>滾球</b><span>{live.length}</span></div>
      <LeagueBoards groups={liveGroups} slip={slip} onToggle={onToggle} />
      {board === 'live' ? null : (
        <>
          <div className="sport-feed-title"><b>智選</b><span>{hot.length}</span></div>
          <div className="sport-cards">
            {hot.slice(0, 8).map((item) => <UpcomingCard key={item.id} item={item} slip={slip} onToggle={onToggle} />)}
          </div>
        </>
      )}
    </>
  )
}

function teamLine(item: Fixture, side: 'home' | 'away') {
  if (item.sport === '籃球') return side === 'home' ? '110.5' : '108.5'
  if (item.sport === '網球' || item.sport === '羽毛球' || item.sport === '乒乓球') return side === 'home' ? '10.5' : '9.5'
  if (item.sport === '棒球') return side === 'home' ? '4.5' : '3.5'
  return side === 'home' ? '1.5' : '0.5'
}

function teamGoals(item: Fixture, side: 'home' | 'away') {
  const nudge = side === 'home' ? 0.05 : -0.03
  return {
    line: teamLine(item, side),
    over: Number((item.total.over + nudge).toFixed(2)),
    under: Number(Math.max(item.total.under - nudge, 1.01).toFixed(2)),
  }
}

function bothTeams(item: Fixture) {
  return {
    yes: Number((item.money.draw ? Math.min(item.money.draw + 0.15, 3.4) : 1.72).toFixed(2)),
    no: Number((item.money.home > item.money.away ? 1.48 : 1.86).toFixed(2)),
  }
}

function MatchRow({ item, slip, onToggle }: { item: Fixture; slip: SlipItem[]; onToggle: (item: SlipItem) => void }) {
  const title = `${item.home} vs ${item.away}`
  const selected = (key: string) => slip.some((pick) => pick.key === key)
  const draw = item.money.draw
  const homeGoals = teamGoals(item, 'home')
  const awayGoals = teamGoals(item, 'away')
  const both = bothTeams(item)
  const homeScore = item.score?.split(' - ')[0]
  const awayScore = item.score?.split(' - ')[1]
  return (
    <article className="sport-board-row">
      <div className="sport-board-side sport-teams">
        <time>{item.board === 'live' ? item.minute : item.start}{item.board === 'live' ? <i>滾球</i> : null}</time>
        <b>{item.home}{homeScore ? <em>{homeScore}</em> : null}</b>
        <b>{item.away}{awayScore ? <em>{awayScore}</em> : null}</b>
      </div>
      <div className="sport-market-col">
        <OddButton stack selected={selected(`${item.id}:hh`)} label={item.handicap.line} price={item.handicap.home} onClick={() => onToggle({ key: `${item.id}:hh`, match: title, pick: `讓球 ${item.home} ${item.handicap.line}`, price: item.handicap.home })} />
        <OddButton stack selected={selected(`${item.id}:ha`)} label={flipLine(item.handicap.line)} price={item.handicap.away} onClick={() => onToggle({ key: `${item.id}:ha`, match: title, pick: `讓球 ${item.away} ${flipLine(item.handicap.line)}`, price: item.handicap.away })} />
      </div>
      <div className="sport-market-col">
        <OddButton stack selected={selected(`${item.id}:ov`)} label={`大 ${item.total.line}`} price={item.total.over} onClick={() => onToggle({ key: `${item.id}:ov`, match: title, pick: `大 ${item.total.line}`, price: item.total.over })} />
        <OddButton stack selected={selected(`${item.id}:un`)} label={`小 ${item.total.line}`} price={item.total.under} onClick={() => onToggle({ key: `${item.id}:un`, match: title, pick: `小 ${item.total.line}`, price: item.total.under })} />
      </div>
      <div className="sport-market-col">
        <OddButton stack selected={selected(`${item.id}:mh`)} label="主" price={item.money.home} onClick={() => onToggle({ key: `${item.id}:mh`, match: title, pick: `${item.home} 獨贏`, price: item.money.home })} />
        <OddButton stack selected={selected(`${item.id}:ma`)} label="客" price={item.money.away} onClick={() => onToggle({ key: `${item.id}:ma`, match: title, pick: `${item.away} 獨贏`, price: item.money.away })} />
        {draw ? <OddButton stack selected={selected(`${item.id}:md`)} label="和" price={draw} onClick={() => onToggle({ key: `${item.id}:md`, match: title, pick: '和局', price: draw })} /> : null}
      </div>
      <div className="sport-market-col">
        <OddButton stack selected={selected(`${item.id}:to`)} label={`大 ${homeGoals.line}`} price={homeGoals.over} onClick={() => onToggle({ key: `${item.id}:to`, match: title, pick: `主隊進球 大 ${homeGoals.line}`, price: homeGoals.over })} />
        <OddButton stack selected={selected(`${item.id}:tu`)} label={`小 ${homeGoals.line}`} price={homeGoals.under} onClick={() => onToggle({ key: `${item.id}:tu`, match: title, pick: `主隊進球 小 ${homeGoals.line}`, price: homeGoals.under })} />
      </div>
      <div className="sport-market-col">
        <OddButton stack selected={selected(`${item.id}:ao`)} label={`大 ${awayGoals.line}`} price={awayGoals.over} onClick={() => onToggle({ key: `${item.id}:ao`, match: title, pick: `客隊進球 大 ${awayGoals.line}`, price: awayGoals.over })} />
        <OddButton stack selected={selected(`${item.id}:au`)} label={`小 ${awayGoals.line}`} price={awayGoals.under} onClick={() => onToggle({ key: `${item.id}:au`, match: title, pick: `客隊進球 小 ${awayGoals.line}`, price: awayGoals.under })} />
      </div>
      <div className="sport-market-col">
        <OddButton stack selected={selected(`${item.id}:by`)} label="是" price={both.yes} onClick={() => onToggle({ key: `${item.id}:by`, match: title, pick: '雙方進球 是', price: both.yes })} />
        <OddButton stack selected={selected(`${item.id}:bn`)} label="不是" price={both.no} onClick={() => onToggle({ key: `${item.id}:bn`, match: title, pick: '雙方進球 不是', price: both.no })} />
      </div>
    </article>
  )
}

function OddButton({ label, price, selected, stack, onClick }: { label: string; price: number; selected: boolean; stack?: boolean; onClick: () => void }) {
  return (
    <button type="button" className={`${selected ? 'sport-odd on' : 'sport-odd'}${stack ? ' stack' : ''}`} onClick={onClick}>
      <span>{label}</span><b>{price.toFixed(2)}</b>
    </button>
  )
}

function SlipPanel({ slip, stake, balance, placed, onStake, onRemove, onSubmit }: { slip: SlipItem[]; stake: number | null; balance: number; placed: number; onStake: (value: number | null) => void; onRemove: (key: string) => void; onSubmit: () => void }) {
  const back = slip.reduce((sum, item) => sum + (stake || 0) * item.price, 0)
  return (
    <div className="sport-slip-inner">
      <b>注單</b>
      <p>餘額 {money(balance)} · 已送出 {placed} 筆</p>
      {slip.length ? slip.map((item) => (
        <div key={item.key} className="sport-slip-item">
          <div><strong>{item.pick}</strong><span>{item.match}</span></div>
          <em>{item.price.toFixed(2)}</em>
          <button type="button" onClick={() => onRemove(item.key)}>移除</button>
        </div>
      )) : <p className="sport-empty">點賠率加進注單。這是示意，不會真的扣款。</p>}
      <label>單注金額<InputNumber min={1} value={stake} onChange={onStake} style={{ width: '100%' }} /></label>
      <p>預估返還 {money(back)}</p>
      <Button type="primary" block onClick={onSubmit}>送出注單</Button>
    </div>
  )
}

function Empty({ text }: { text: string }) {
  return <p className="sport-empty">{text}</p>
}

function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 1100px)').matches)
  useEffect(() => {
    const media = window.matchMedia('(max-width: 1100px)')
    const onChange = () => setNarrow(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])
  return narrow
}

function flipLine(line: string) {
  if (line.startsWith('+')) return line.replace('+', '-')
  if (line.startsWith('-')) return `+${line.slice(1)}`
  return line
}

function groupBy<T>(items: T[], key: (item: T) => string) {
  const map = new Map<string, T[]>()
  items.forEach((item) => {
    const name = key(item)
    map.set(name, [...(map.get(name) ?? []), item])
  })
  return [...map.entries()]
}
