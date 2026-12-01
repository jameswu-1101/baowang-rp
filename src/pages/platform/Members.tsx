import { Button, Descriptions, Input, Modal, Select, Space, Table, Tabs } from 'antd'
import dayjs from 'dayjs'
import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePageTab } from '../../pageTab'
import { db, money, nextVip, pushLog, toast, useDb, type BetRow, type FundRow, type Member, type RiskRow } from '../../state'
import { PageIntro, StatusTag } from '../../ui'

export function PlatformMembers() {
  useDb()
  const [tab, setTab] = usePageTab('list')
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState('全部')
  const [level, setLevel] = useState('全部')
  const [selected, setSelected] = useState<Member | null>(null)
  const [rejected, setRejected] = useState<FundRow | null>(null)
  const navigate = useNavigate()

  const text = keyword.trim().toLowerCase()
  const members = db.members.filter((member) => {
    const matched = !text || `${member.id}${member.name}${member.phone}${member.agent}`.toLowerCase().includes(text)
    return matched && (status === '全部' || member.status === status) && (level === '全部' || member.level === level)
  })
  const funds = db.funds.filter((row) => !text || row.member.toLowerCase().includes(text)).slice().sort((a, b) => b.at.localeCompare(a.at))
  const bets = db.bets.filter((row) => !text || row.member.toLowerCase().includes(text)).slice().sort((a, b) => b.at.localeCompare(a.at))
  const risks = db.risks.filter((row) => !text || row.member.toLowerCase().includes(text))
  function toggleFreeze() {
    if (!selected) return
    const next = selected.status === '凍結' ? '正常' : '凍結'
    selected.status = next
    selected.statusReason = next === '凍結' ? '人工凍結' : undefined
    pushLog(next === '凍結' ? '凍結會員' : '解除凍結', selected.name)
    toast(next === '凍結' ? '已凍結此會員（示意）' : '已恢復此會員（示意）')
  }

  function toggleRule(id: string) {
    const rule = db.riskRules.find((item) => item.id === id)
    if (!rule) return
    rule.enabled = !rule.enabled
    pushLog(rule.enabled ? '啟用風控規則' : '停用風控規則', rule.name)
    toast(`${rule.name}已${rule.enabled ? '啟用' : '停用'}`)
  }

  if (selected) {
    return <MemberDetail member={selected} onBack={() => setSelected(null)} onToggleStatus={toggleFreeze} />
  }

  return (
    <div>
      <PageIntro
        title="會員管理"
        desc="查會員、資金、投注，以及需要人工看過的風控名單和規則。"
        review="資金紀錄裡，待審核會前往審核頁，拒絕會顯示原因。風控規則只負責標示。"
      />
      <Tabs
        activeKey={tab}
        onChange={setTab}
        items={[
          { key: 'list', label: '會員列表' },
          { key: 'funds', label: '資金紀錄' },
          { key: 'bets', label: '投注紀錄' },
          { key: 'risks', label: '風控名單' },
          { key: 'rules', label: '風控規則' },
        ]}
      />
      <Space wrap style={{ marginBottom: 12 }}>
        <Input allowClear placeholder="搜尋帳號、姓名、手機、代理" value={keyword} onChange={(event) => setKeyword(event.target.value)} style={{ width: 260 }} />
        {tab === 'list' ? (
          <>
            <Select value={status} onChange={setStatus} style={{ width: 120 }} options={['全部', '正常', '凍結', '停用'].map((value) => ({ value, label: value }))} />
            <Select value={level} onChange={setLevel} style={{ width: 120 }} options={['全部', '普通', 'VIP1', 'VIP2', 'VIP3', 'VIP4', 'VIP5'].map((value) => ({ value, label: value }))} />
          </>
        ) : null}
      </Space>
      {tab === 'list' ? (
        <Table
          rowKey="id"
          dataSource={members}
          pagination={{ pageSize: 20, hideOnSinglePage: true }}
          onRow={(row) => ({ onClick: () => setSelected(row), style: { cursor: 'pointer' } })}
          columns={[
            { title: '帳號', dataIndex: 'id' },
            { title: '姓名', dataIndex: 'name' },
            { title: '層級', dataIndex: 'level' },
            { title: '上級代理', dataIndex: 'agent' },
            { title: '餘額', dataIndex: 'balance', align: 'right', render: (value: number) => money(value) },
            { title: '有效投注', dataIndex: 'validBet', align: 'right', render: (value: number) => money(value) },
            { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
            { title: '最後登入', dataIndex: 'lastLogin' },
          ]}
        />
      ) : null}
      {tab === 'funds' ? (
        <Table
          rowKey="id"
          dataSource={funds}
          pagination={{ pageSize: 20, hideOnSinglePage: true }}
          onRow={(row) => {
            const clickable = row.status === '拒絕' || row.status === '待審核'
            return {
              style: { cursor: clickable ? 'pointer' : undefined },
              onClick: () => {
                if (row.status === '拒絕') setRejected(row)
                if (row.status === '待審核') navigate(`/platform/finance?tab=${row.type === '充值' ? 'deposit' : 'withdraw'}`)
              },
            }
          }}
          columns={[
            { title: '單號', dataIndex: 'id' },
            { title: '會員', dataIndex: 'member' },
            { title: '類型', dataIndex: 'type' },
            { title: '金額', dataIndex: 'amount', align: 'right', render: (value: number) => <span style={{ color: value < 0 ? '#cf1322' : '#389e0d' }}>{money(value)}</span> },
            { title: '通道', dataIndex: 'channel' },
            { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
            { title: '時間', dataIndex: 'at' },
          ]}
        />
      ) : null}
      {tab === 'bets' ? (
        <Table
          rowKey="id"
          dataSource={bets}
          pagination={{ pageSize: 20, hideOnSinglePage: true }}
          columns={[
            { title: '單號', dataIndex: 'id' },
            { title: '會員', dataIndex: 'member' },
            { title: '產品', dataIndex: 'product' },
            { title: '內容', dataIndex: 'content' },
            { title: '投注', dataIndex: 'stake', align: 'right', render: (value: number) => money(value) },
            { title: '派彩', dataIndex: 'payout', align: 'right', render: (value: number) => money(value) },
            { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          ]}
        />
      ) : null}
      {tab === 'risks' ? (
        <Table
          rowKey="id"
          dataSource={risks}
          pagination={false}
          columns={[
            { title: '會員', dataIndex: 'member' },
            { title: '原因', dataIndex: 'reason' },
            { title: '等級', dataIndex: 'level', render: (value: string) => <StatusTag value={value === '高' ? '異常' : '觀察'} /> },
            { title: '處置', dataIndex: 'action' },
            { title: '時間', dataIndex: 'at' },
          ]}
        />
      ) : null}
      {tab === 'rules' ? (
        <Table
          rowKey="id"
          dataSource={db.riskRules}
          pagination={false}
          columns={[
            { title: '規則', dataIndex: 'name' },
            { title: '條件', dataIndex: 'condition' },
            { title: '提示', dataIndex: 'action' },
            { title: '狀態', dataIndex: 'enabled', render: (value: boolean) => <StatusTag value={value ? '啟用' : '停用'} /> },
            { title: '開關', render: (_, row) => <Button onClick={() => toggleRule(row.id)}>{row.enabled ? '停用' : '啟用'}</Button> },
          ]}
        />
      ) : null}
      <Modal title="拒絕原因" open={!!rejected} footer={null} onCancel={() => setRejected(null)}>
        {rejected ? (
          <Descriptions column={1} size="small">
            <Descriptions.Item label="單號">{rejected.id}</Descriptions.Item>
            <Descriptions.Item label="會員">{rejected.member}</Descriptions.Item>
            <Descriptions.Item label="類型">{rejected.type}</Descriptions.Item>
            <Descriptions.Item label="金額">{money(rejected.amount)}</Descriptions.Item>
            <Descriptions.Item label="原因">{rejected.reason || '未填寫原因'}</Descriptions.Item>
          </Descriptions>
        ) : null}
      </Modal>
    </div>
  )
}

function MemberDetail({ member, onBack, onToggleStatus }: { member: Member; onBack: () => void; onToggleStatus: () => void }) {
  const [tab, setTab] = useState('login')
  const [reasonOpen, setReasonOpen] = useState(false)
  const explainStatus = member.status === '凍結' || member.status === '停用' ? () => setReasonOpen(true) : undefined
  const upgrade = nextVip(member)
  const logins = loginEvents(member)
  const changes = auditRows(member)
  const bets = db.bets.filter((bet) => bet.member === member.name)
  const funds = db.funds.filter((row) => row.member === member.name).slice().sort((a, b) => b.at.localeCompare(a.at))
  const risks = db.risks.filter((row) => row.member === member.name)

  return (
    <div className="member-detail">
      <button type="button" className="member-back" onClick={onBack}>← 返回會員列表</button>
      <div className="member-crumb">會員管理 / 會員詳情</div>
      <section className="member-profile">
        <div>
          <div className="member-identity">
            <h2>{member.name}</h2>
            <span className="member-pill">帳號 {member.id}</span>
            <StatusMark status={member.status} onClick={explainStatus} />
          </div>
          <div className="member-meta">
            <span>註冊時間　{member.registeredAt}</span>
            <span>最後登入　{member.lastLogin}</span>
          </div>
        </div>
        <Button onClick={onToggleStatus}>{member.status === '凍結' ? '解除凍結' : '凍結帳號'}</Button>
      </section>
      <div className="member-grid">
        <section className="member-card">
          <h3>基本資料</h3>
          <InfoRow label="帳號" value={member.id} />
          <InfoRow label="姓名" value={member.name} />
          <InfoRow label="層級" value={member.level} />
          <InfoRow label="上級代理" value={member.agent} />
          <InfoRow label="狀態" value={<StatusMark status={member.status} />} onClick={explainStatus} />
          <InfoRow label="升下一級" value={upgrade.next ? `再 ${money(upgrade.gap)} 升 ${upgrade.next}` : '已是最高等級'} />
        </section>
        <section className="member-card">
          <h3>帳戶資料</h3>
          <p className="member-card-note">手機已遮罩。餘額與有效投注隨平台操作更新。</p>
          <InfoRow label="手機" value={member.phone} />
          <InfoRow label="餘額" value={money(member.balance)} />
          <InfoRow label="有效投注" value={money(member.validBet)} />
          <InfoRow label="註冊時間" value={member.registeredAt} />
          <InfoRow label="最後登入" value={member.lastLogin} />
        </section>
      </div>
      <Tabs
        activeKey={tab}
        onChange={setTab}
        items={[
          { key: 'login', label: '登入紀錄' },
          { key: 'audit', label: '資料異動紀錄' },
          { key: 'funds', label: '資金紀錄' },
          { key: 'risks', label: '風控紀錄' },
          { key: 'bets', label: '投注紀錄' },
        ]}
      />
      {tab === 'login' ? (
        <section className="member-card">
          {logins.map((item) => (
            <div className="member-event" key={`${item.at}${item.result}`}>
              <div>
                <b className={item.result === '登入成功' ? 'ok' : 'bad'}>{item.result}</b>
                <span>{item.at}</span>
              </div>
              <div className="member-event-meta">
                <span>{item.ip}</span>
                <span>{item.ua}</span>
              </div>
            </div>
          ))}
          <p className="member-count">共 {logins.length} 筆</p>
        </section>
      ) : null}
      {tab === 'audit' ? (
        <Table
          rowKey={(row) => `${row.field}${row.at}`}
          pagination={false}
          dataSource={changes}
          columns={[
            { title: '欄位', dataIndex: 'field' },
            { title: '動作', dataIndex: 'action' },
            { title: '舊值', dataIndex: 'old' },
            { title: '新值', dataIndex: 'next' },
            { title: '操作人', dataIndex: 'by' },
            { title: '時間', dataIndex: 'at' },
          ]}
        />
      ) : null}
      {tab === 'audit' ? <p className="member-count">共 {changes.length} 筆</p> : null}
      {tab === 'funds' ? <FundTable rows={funds} /> : null}
      {tab === 'risks' ? <RiskTable rows={risks} /> : null}
      {tab === 'bets' ? <BetTable bets={bets} /> : null}
      <Modal title={member.status === '凍結' ? '凍結原因' : '停用原因'} open={reasonOpen} footer={null} onCancel={() => setReasonOpen(false)}>
        <Descriptions column={1} size="small">
          <Descriptions.Item label="會員">{member.name}</Descriptions.Item>
          <Descriptions.Item label="帳號">{member.id}</Descriptions.Item>
          <Descriptions.Item label="狀態">{member.status}</Descriptions.Item>
          <Descriptions.Item label="原因">{member.statusReason || '未填寫原因'}</Descriptions.Item>
        </Descriptions>
      </Modal>
    </div>
  )
}

function StatusMark({ status, onClick }: { status: string; onClick?: () => void }) {
  const className = `member-badge ${badgeClass(status)}`
  if (!onClick) return <span className={className}>{status}</span>
  return <button type="button" className={`${className} is-clickable`} onClick={onClick}>{status}</button>
}

function InfoRow({ label, value, onClick }: { label: string; value: ReactNode; onClick?: () => void }) {
  if (onClick) {
    return (
      <button type="button" className="member-row is-clickable" onClick={onClick}>
        <span>{label}</span>
        <strong>{value}</strong>
      </button>
    )
  }
  return (
    <div className="member-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function FundTable({ rows }: { rows: FundRow[] }) {
  const navigate = useNavigate()
  return (
    <>
      <Table
        rowKey="id"
        pagination={false}
        dataSource={rows}
        locale={{ emptyText: '這位會員沒有資金紀錄。' }}
        onRow={(row) => {
          const clickable = row.status === '待審核'
          return {
            style: { cursor: clickable ? 'pointer' : undefined },
            onClick: () => {
              if (clickable) navigate(`/platform/finance?tab=${row.type === '充值' ? 'deposit' : 'withdraw'}`)
            },
          }
        }}
        columns={[
          { title: '單號', dataIndex: 'id' },
          { title: '類型', dataIndex: 'type' },
          { title: '金額', dataIndex: 'amount', align: 'right', render: (value: number) => <span style={{ color: value < 0 ? '#cf1322' : '#389e0d' }}>{money(value)}</span> },
          { title: '通道', dataIndex: 'channel' },
          { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          { title: '原因', dataIndex: 'reason', render: (value?: string) => value || '—' },
          { title: '時間', dataIndex: 'at' },
        ]}
      />
      <p className="member-count">共 {rows.length} 筆</p>
    </>
  )
}

function RiskTable({ rows }: { rows: RiskRow[] }) {
  return (
    <>
      <Table
        rowKey="id"
        pagination={false}
        dataSource={rows}
        locale={{ emptyText: '這位會員沒有風控紀錄。' }}
        columns={[
          { title: '原因', dataIndex: 'reason' },
          { title: '等級', dataIndex: 'level', render: (value: string) => <StatusTag value={value === '高' ? '異常' : '觀察'} /> },
          { title: '處置', dataIndex: 'action' },
          { title: '時間', dataIndex: 'at' },
        ]}
      />
      <p className="member-count">共 {rows.length} 筆</p>
    </>
  )
}

function BetTable({ bets }: { bets: BetRow[] }) {
  return (
    <>
      <Table
        rowKey="id"
        pagination={false}
        dataSource={bets}
        locale={{ emptyText: '這位會員在示意資料裡沒有投注。' }}
        columns={[
          { title: '單號', dataIndex: 'id' },
          { title: '產品', dataIndex: 'product' },
          { title: '內容', dataIndex: 'content' },
          { title: '投注', dataIndex: 'stake', align: 'right', render: (value: number) => money(value) },
          { title: '派彩', dataIndex: 'payout', align: 'right', render: (value: number) => money(value) },
          { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          { title: '時間', dataIndex: 'at' },
        ]}
      />
      <p className="member-count">共 {bets.length} 筆</p>
    </>
  )
}

function badgeClass(status: string) {
  if (status === '正常') return 'ok'
  if (status === '凍結') return 'warn'
  return 'bad'
}

function loginEvents(member: Member) {
  const at = dayjs(member.lastLogin, 'YYYY-MM-DD HH:mm')
  return [
    { result: '登入成功', at: at.format('YYYY-MM-DD HH:mm:ss'), ip: '203.0.113.42', ua: 'Chrome 128 · macOS' },
    { result: '密碼錯誤', at: at.subtract(1, 'day').hour(8).minute(11).second(3).format('YYYY-MM-DD HH:mm:ss'), ip: '198.51.100.7', ua: 'Safari 17 · iOS' },
    { result: '登入成功', at: at.subtract(7, 'day').hour(19).minute(47).second(55).format('YYYY-MM-DD HH:mm:ss'), ip: '203.0.113.42', ua: 'Chrome 128 · macOS' },
  ]
}

function auditRows(member: Member) {
  const rows = [
    { field: '手機', action: '更新', old: '09******00', next: member.phone, by: 'demo.ops', at: member.lastLogin },
    { field: '狀態', action: '更新', old: member.status === '正常' ? '凍結' : '正常', next: member.status, by: 'demo.ops', at: member.lastLogin },
  ]
  if (member.level !== '普通') {
    rows.splice(1, 0, { field: '層級', action: '更新', old: '普通', next: member.level, by: 'demo.ops', at: member.registeredAt })
  }
  return rows
}
