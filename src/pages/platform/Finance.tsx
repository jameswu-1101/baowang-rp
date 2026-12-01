import { Button, Checkbox, Form, Input, InputNumber, Select, Space, Table, Tabs } from 'antd'
import { useState } from 'react'
import { usePageTab } from '../../pageTab'
import { db, money, nowText, pushLog, toast, useDb } from '../../state'
import { PageIntro, StatusTag } from '../../ui'

export function PlatformFinance() {
  useDb()
  const [tab, setTab] = usePageTab('deposit')
  const [onlyPending, setOnlyPending] = useState(true)
  const [member, setMember] = useState('林承翰')
  const [direction, setDirection] = useState('加點')
  const [amount, setAmount] = useState<number | null>(null)
  const [reason, setReason] = useState('')

  const rows = db.cashOrders.filter((order) => {
    if (order.type !== (tab === 'deposit' ? '充值' : '提現')) return false
    return !onlyPending || order.status === '待審核'
  })

  function review(id: string, passed: boolean) {
    const order = db.cashOrders.find((item) => item.id === id)
    if (!order || order.status !== '待審核') return
    const person = db.members.find((item) => item.name === order.member)
    if (passed && order.type === '提現' && person && person.balance < order.amount) {
      toast('餘額不足，不能通過這筆提現')
      return
    }
    order.status = passed ? '完成' : '拒絕'
    const signed = order.type === '充值' ? order.amount : -order.amount
    if (passed && person) person.balance += signed
    const existing = db.funds.find((row) => row.member === order.member && row.type === order.type && Math.abs(row.amount) === order.amount && row.status === '待審核')
    if (existing) {
      existing.status = order.status
      existing.at = nowText()
      if (!passed) existing.reason = order.risk || '人工審核拒絕'
    } else if (passed) {
      db.funds.unshift({ id: order.id, member: order.member, type: order.type, amount: signed, channel: order.channel, status: '完成', at: nowText() })
    }
    pushLog(passed ? `通過${order.type}` : `拒絕${order.type}`, `${order.member} ${order.id}`)
    toast(passed ? `已通過${order.member}的${order.type}` : `已拒絕${order.member}的${order.type}`)
  }

  function submitAdjust() {
    if (!amount || amount <= 0 || !reason.trim()) {
      toast('請填大於 0 的金額和原因')
      return
    }
    const person = db.members.find((item) => item.name === member)
    if (!person) return
    if (direction === '扣點' && person.balance < amount) {
      toast('餘額不足')
      return
    }
    const signed = direction === '加點' ? amount : -amount
    person.balance += signed
    db.funds.unshift({ id: `F${Date.now().toString().slice(-4)}`, member: person.name, type: '調整', amount: signed, channel: reason.trim(), status: '完成', at: nowText() })
    pushLog('人工調帳', `${person.name} ${direction} ${amount}｜${reason.trim()}`)
    setAmount(null)
    setReason('')
    toast('已完成調帳，原因已寫入日誌')
  }

  return (
    <div>
      <PageIntro
        title="資金管理"
        desc="處理充值和提現，並做有原因的人工加點、扣點。通過後會改會員餘額，也會出現在會員的資金紀錄。"
        review="先看標了風控原因的提現，再通過或拒絕。人工調帳送出後到系統管理的操作日誌可看到原因。"
      />
      <Tabs activeKey={tab} onChange={setTab} items={[{ key: 'deposit', label: '充值審核' }, { key: 'withdraw', label: '提現審核' }, { key: 'adjust', label: '人工調帳' }]} />
      {tab !== 'adjust' ? (
        <>
          <Checkbox checked={onlyPending} onChange={(event) => setOnlyPending(event.target.checked)} style={{ marginBottom: 12 }}>只看待審核</Checkbox>
          <Table
            rowKey="id"
            dataSource={rows}
            pagination={false}
            columns={[
              { title: '單號', dataIndex: 'id' },
              { title: '會員', dataIndex: 'member' },
              { title: '代理', dataIndex: 'agent' },
              { title: '金額', dataIndex: 'amount', align: 'right', render: (value: number) => money(value) },
              { title: '通道', dataIndex: 'channel' },
              { title: '風控提示', dataIndex: 'risk', render: (value: string) => value || '—' },
              { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
              {
                title: '審核',
                render: (_, row) => row.status === '待審核' ? (
                  <Space>
                    <Button type="primary" onClick={() => review(row.id, true)}>通過</Button>
                    <Button danger onClick={() => review(row.id, false)}>拒絕</Button>
                  </Space>
                ) : null,
              },
            ]}
          />
        </>
      ) : (
        <Form layout="vertical" onFinish={submitAdjust} style={{ maxWidth: 480 }}>
          <Form.Item label="會員"><Select value={member} onChange={setMember} options={db.members.map((item) => ({ value: item.name, label: item.name }))} /></Form.Item>
          <Form.Item label="方向"><Select value={direction} onChange={setDirection} options={[{ value: '加點', label: '加點' }, { value: '扣點', label: '扣點' }]} /></Form.Item>
          <Form.Item label="金額"><InputNumber min={0} value={amount} onChange={setAmount} style={{ width: '100%' }} placeholder="例如 100" /></Form.Item>
          <Form.Item label="原因"><Input value={reason} onChange={(event) => setReason(event.target.value)} placeholder="例如 活動補點" /></Form.Item>
          <Button type="primary" htmlType="submit">送出調帳</Button>
        </Form>
      )}
    </div>
  )
}
