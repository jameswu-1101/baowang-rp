import { Badge, Button, Card, Empty, Input, List, Segmented, Space, Tabs, Tag, Typography } from 'antd'
import { useEffect, useRef, useState } from 'react'
import { db, money, nowText, pushLog, toast, useDb, type Conversation } from '../../state'
import { PageIntro, StatusTag } from '../../ui'

const replies: Record<string, string[]> = {
  M100281: ['好，那我再等一下。', '大概幾點可以到？', '收到，謝謝。'],
  M101330: ['那其他廳可以玩嗎？', '好，我先去歐亞廳。'],
  M100552: ['好的，麻煩了。', '大概什麼時候會補？'],
  M100884: ['我沒有做任何違規的事。', '那要提供什麼資料？'],
}

export function PlatformSupport() {
  useDb()
  const [filter, setFilter] = useState('全部')
  const [activeId, setActiveId] = useState(db.conversations[0]?.id ?? '')
  const [draft, setDraft] = useState('')
  const [infoTab, setInfoTab] = useState('profile')
  const [typingId, setTypingId] = useState('')
  const threadRef = useRef<HTMLDivElement>(null)
  const statusOrder: Record<Conversation['status'], number> = { 排隊中: 0, 對話中: 1, 已結束: 2 }
  const list = db.conversations.filter((item) => filter === '全部' || item.status === filter).slice().sort((a, b) => statusOrder[a.status] - statusOrder[b.status])
  const active = db.conversations.find((item) => item.id === activeId) ?? null
  const member = db.members.find((item) => item.id === active?.memberId) ?? null
  const funds = member ? db.funds.filter((row) => row.member === member.name).slice().sort((a, b) => b.at.localeCompare(a.at)) : []
  const bets = member ? db.bets.filter((row) => row.member === member.name).slice().sort((a, b) => b.at.localeCompare(a.at)) : []

  useEffect(() => {
    const timers: number[] = []
    const later = (ms: number, task: () => void) => timers.push(window.setTimeout(task, ms))
    const time = () => nowText().slice(11)
    later(8000, () => {
      const conversation = db.conversations.find((item) => item.id === 'C24018')
      const text = '請問大概還要多久？'
      if (!conversation || conversation.status === '已結束' || conversation.messages.some((item) => item.text === text)) return
      conversation.messages.push({ from: 'member', text, at: time() })
      conversation.updatedAt = time()
    })
    later(18000, () => {
      if (db.conversations.some((item) => item.id === 'C24031')) return
      db.conversations.unshift({
        id: 'C24031',
        memberId: 'M101024',
        topic: '充值成功但餘額沒變',
        status: '排隊中',
        unread: 1,
        updatedAt: time(),
        messages: [
          { from: 'system', text: '會員從錢包頁進線', at: time() },
          { from: 'member', text: '剛剛充值 3000 顯示成功，但餘額沒有變。', at: time() },
        ],
      })
      toast('新對話進線：陳品妍')
    })
    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [])

  useEffect(() => {
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight })
  }, [active?.messages.length, typingId, activeId])

  function push(conversation: Conversation, from: 'member' | 'agent' | 'system', text: string) {
    const at = nowText().slice(11)
    conversation.messages.push({ from, text, at })
    conversation.updatedAt = at
    if (from === 'member' && conversation.id !== activeId) conversation.unread += 1
  }

  function send() {
    if (!active || !draft.trim() || active.status !== '對話中') return
    push(active, 'agent', draft.trim())
    setDraft('')
    pushLog('回覆客服對話', active.id)
    const queue = replies[active.memberId]
    const reply = queue?.shift()
    if (!reply) return
    window.setTimeout(() => setTypingId(active.id), 1200)
    window.setTimeout(() => {
      setTypingId('')
      if (active.status === '對話中') push(active, 'member', reply)
    }, 3200)
  }

  const deposit = funds.filter((row) => row.status === '完成' && row.type === '充值').reduce((sum, row) => sum + row.amount, 0)
  const withdraw = funds.filter((row) => row.status === '完成' && row.type === '提現').reduce((sum, row) => sum - row.amount, 0)

  return (
    <div>
      <PageIntro title="客服管理" desc="左邊是會員對話列表，中間即時聊天，右邊是這位會員的資料、充提紀錄與下注紀錄。" review="接入排隊中的對話並送出訊息，會員約 3 秒後回覆；稍等片刻會有新訊息與新對話進線。" />
      <div className="cs">
        <Card title="對話" extra={<Typography.Text type="secondary">排隊 {db.conversations.filter((item) => item.status === '排隊中').length} · 進行 {db.conversations.filter((item) => item.status === '對話中').length}</Typography.Text>} styles={{ body: { padding: 8 } }}>
          <Segmented block value={filter} onChange={(value) => setFilter(String(value))} options={['全部', '排隊中', '對話中', '已結束']} style={{ marginBottom: 8 }} />
          <List
            dataSource={list}
            locale={{ emptyText: '沒有符合的對話' }}
            renderItem={(item) => {
              const person = db.members.find((entry) => entry.id === item.memberId)
              const last = [...item.messages].reverse().find((message) => message.from !== 'system')
              return (
                <List.Item style={{ cursor: 'pointer', background: item.id === activeId ? '#e6f4ff' : undefined, paddingInline: 8 }} onClick={() => { setActiveId(item.id); item.unread = 0; setDraft('') }}>
                  <List.Item.Meta
                    title={<Space><span>{person?.name}</span><Typography.Text type="secondary">{item.updatedAt}</Typography.Text></Space>}
                    description={
                      <div>
                        <div>{item.topic}</div>
                        <Space>
                          <span>{typingId === item.id ? '輸入中…' : `${last?.from === 'agent' ? '我：' : ''}${last?.text ?? ''}`}</span>
                          {item.unread ? <Badge count={item.unread} /> : <StatusTag value={item.status} />}
                        </Space>
                      </div>
                    }
                  />
                </List.Item>
              )
            }}
          />
        </Card>
        <Card
          title={active ? `${member?.name ?? ''} · ${active.topic}` : '對話'}
          extra={active ? <Space><StatusTag value={active.status} />{active.status === '對話中' ? <Button onClick={() => { active.status = '已結束'; push(active, 'system', '客服 demo.ops 結束對話'); pushLog('結束客服對話', active.id); toast('對話已結束') }}>結束對話</Button> : null}</Space> : null}
          styles={{ body: { display: 'flex', flexDirection: 'column', height: 560, padding: 0 } }}
        >
          {active ? (
            <>
              <div className="cs-thread" ref={threadRef}>
                {active.messages.map((message, index) => message.from === 'system' ? <p className="cs-system" key={index}>{message.text} · {message.at}</p> : (
                  <div className={`cs-msg ${message.from}`} key={index}><div className="cs-bubble">{message.text}</div><Typography.Text type="secondary">{message.at}</Typography.Text></div>
                ))}
                {typingId === active.id ? <div className="cs-msg member"><div className="cs-bubble">輸入中…</div></div> : null}
              </div>
              <div style={{ padding: 12 }}>
                {active.status === '排隊中' ? <Button type="primary" onClick={() => { active.status = '對話中'; active.unread = 0; push(active, 'system', '客服 demo.ops 已接入'); pushLog('接入對話', active.id) }}>接入對話</Button> : null}
                {active.status === '已結束' ? <Typography.Text type="secondary">對話已結束，只能查看紀錄。</Typography.Text> : null}
                {active.status === '對話中' ? (
                  <>
                    <Space wrap style={{ marginBottom: 8 }}>{db.replies.map((reply) => <Tag key={reply.id} style={{ cursor: 'pointer' }} onClick={() => setDraft(reply.content)}>{reply.title}</Tag>)}</Space>
                    <Space.Compact style={{ width: '100%' }}>
                      <Input.TextArea value={draft} rows={2} placeholder="輸入訊息，Enter 送出，Shift + Enter 換行" onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); send() } }} />
                      <Button type="primary" disabled={!draft.trim()} onClick={send}>送出</Button>
                    </Space.Compact>
                  </>
                ) : null}
              </div>
            </>
          ) : <Empty description="從左邊選一個對話" />}
        </Card>
        <Card title={member?.name ?? '會員'}>
          {member ? (
            <>
              <Space><StatusTag value={member.status} /><Typography.Text type="secondary">{member.id} · {member.level} · {member.agent}</Typography.Text></Space>
              <Tabs activeKey={infoTab} onChange={setInfoTab} items={[{ key: 'profile', label: '會員資料' }, { key: 'funds', label: '充提紀錄' }, { key: 'bets', label: '下注紀錄' }]} />
              {infoTab === 'profile' ? (
                <div>
                  <p>餘額 {money(member.balance)}</p>
                  <p>手機 {member.phone}</p>
                  <p>上級代理 {member.agent}</p>
                  <p>註冊時間 {member.registeredAt}</p>
                  <p>最後登入 {member.lastLogin}</p>
                  <p>待審提現 {funds.filter((row) => row.status === '待審核').length} 筆</p>
                  <p>未結注單 {bets.filter((row) => row.status === '未結算').length} 筆</p>
                </div>
              ) : null}
              {infoTab === 'funds' ? (
                <div>
                  <p>累計充值 {money(deposit)} · 累計提現 {money(withdraw)}</p>
                  {funds.map((row) => <p key={row.id}>{row.type} {money(row.amount)} · {row.at} · {row.status}</p>)}
                </div>
              ) : null}
              {infoTab === 'bets' ? (
                <div>
                  {bets.map((row) => <p key={row.id}>{row.product} · {row.content} · {money(row.stake)} · 派彩 {money(row.payout)} · {row.status}</p>)}
                </div>
              ) : null}
            </>
          ) : null}
        </Card>
      </div>
    </div>
  )
}
