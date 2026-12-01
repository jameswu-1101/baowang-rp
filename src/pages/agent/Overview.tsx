import { Button, Form, Input, Modal, Space, Table, Tabs, Typography } from 'antd'
import { useState } from 'react'
import { copyText, db, money, nextAgentId, nowText, toast, useDb } from '../../state'
import { PageIntro, StatusTag, signedColor } from '../../ui'

export function AgentOverview() {
  useDb()
  const [tab, setTab] = useState('subs')
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [host, setHost] = useState('')
  const names = new Set(db.directMembers.map((member) => member.name))
  const orders = db.cashOrders.filter((order) => order.agent === '華南一組' || names.has(order.member)).map((order) => ({ id: order.id, member: order.member, type: order.type, amount: order.amount, status: order.status, at: order.at }))
  const booked = new Set(orders.map((order) => order.id))
  const funds = db.funds.filter((row) => names.has(row.member) && !booked.has(row.id)).map((row) => ({ id: row.id, member: row.member, type: row.type, amount: row.amount, status: row.status, at: row.at }))
  const downline = [...orders, ...funds]

  function saveSub() {
    if (!name.trim()) {
      toast('請填下級名稱')
      return
    }
    const id = nextAgentId()
    db.subAgents.unshift({ id, name: name.trim(), members: 0, valid: 0, winloss: 0, status: '正常' })
    db.agents.unshift({ id, name: name.trim(), level: '代理', parent: '華南一組', members: 0, rate: '20%', status: '正常', monthValid: 0, monthProfit: 0 })
    setName('')
    setOpen(false)
    toast('已新增下級，平台的代理列表也看得到')
  }

  function requestDomain() {
    if (!host.trim()) {
      toast('請填想申請的域名')
      return
    }
    db.domainRequests.unshift({ id: `DR${Date.now().toString().slice(-4)}`, agent: '華南一組', host: host.trim(), status: '待審核', at: nowText() })
    setHost('')
    toast('已送出域名申請，等平台核准')
  }

  return (
    <div>
      <PageIntro title="代理總覽" desc="開下級、看直屬會員和下線資金，並用素材與域名申請拉新。" review="新增下級後回平台代理列表可找到同一筆。域名申請要等平台核准才會進推廣域名。" />
      <Tabs activeKey={tab} onChange={setTab} items={[{ key: 'subs', label: '下級代理' }, { key: 'members', label: '直屬會員' }, { key: 'funds', label: '下線資金' }, { key: 'promo', label: '推廣工具' }]} />
      {tab === 'subs' ? (
        <>
          <Space style={{ marginBottom: 12 }}><Button type="primary" onClick={() => setOpen(true)}>新增下級</Button></Space>
          <Table rowKey="id" pagination={false} dataSource={db.subAgents} columns={[
            { title: '下級', dataIndex: 'name' },
            { title: '會員', dataIndex: 'members', align: 'right' },
            { title: '今日有效投注', dataIndex: 'valid', align: 'right', render: (value: number) => money(value) },
            { title: '今日輸贏', dataIndex: 'winloss', align: 'right', render: (value: number) => <span style={{ color: signedColor(value) }}>{money(value)}</span> },
            { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          ]} />
        </>
      ) : null}
      {tab === 'members' ? (
        <Table rowKey="id" pagination={false} dataSource={db.directMembers} columns={[
          { title: '帳號', dataIndex: 'id' },
          { title: '姓名', dataIndex: 'name' },
          { title: '加入日', dataIndex: 'joined' },
          { title: '今日有效投注', dataIndex: 'valid', align: 'right', render: (value: number) => money(value) },
          { title: '今日輸贏', dataIndex: 'winloss', align: 'right', render: (value: number) => <span style={{ color: signedColor(value) }}>{money(value)}</span> },
          { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
        ]} />
      ) : null}
      {tab === 'funds' ? (
        <Table rowKey="id" pagination={false} dataSource={downline} columns={[
          { title: '單號', dataIndex: 'id' },
          { title: '會員', dataIndex: 'member' },
          { title: '類型', dataIndex: 'type' },
          { title: '金額', dataIndex: 'amount', align: 'right', render: (value: number) => money(Math.abs(value)) },
          { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          { title: '時間', dataIndex: 'at' },
        ]} />
      ) : null}
      {tab === 'promo' ? (
        <div>
          <Typography.Paragraph>邀請碼 {db.promo.code}</Typography.Paragraph>
          <Typography.Paragraph copyable={{ text: db.promo.link, onCopy: () => copyText(db.promo.link) }}>{db.promo.link}</Typography.Paragraph>
          <Button onClick={() => copyText(db.promo.link)}>複製推廣連結</Button>
          <Table style={{ marginTop: 16 }} rowKey="id" pagination={false} dataSource={db.materials} columns={[{ title: '素材', dataIndex: 'name' }, { title: '尺寸', dataIndex: 'size' }]} />
          <Form layout="inline" style={{ margin: '16px 0' }} onFinish={requestDomain}>
            <Form.Item label="申請域名"><Input value={host} placeholder="例如 xm.yaobo.example" onChange={(event) => setHost(event.target.value)} /></Form.Item>
            <Button type="primary" htmlType="submit">送出申請</Button>
          </Form>
          <Table rowKey="id" pagination={false} dataSource={db.domainRequests.filter((item) => item.agent === '華南一組')} columns={[{ title: '已申請', dataIndex: 'host' }, { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> }, { title: '時間', dataIndex: 'at' }]} />
        </div>
      ) : null}
      <Modal title="新增下級" open={open} onCancel={() => setOpen(false)} onOk={saveSub} okText="建立">
        <Form layout="vertical"><Form.Item label="下級名稱"><Input value={name} placeholder="例如 廈門分組" onChange={(event) => setName(event.target.value)} /></Form.Item></Form>
      </Modal>
    </div>
  )
}
