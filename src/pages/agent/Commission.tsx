import { Button, Card, Drawer, Form, InputNumber, Select, Table, Tabs, Tag, Typography } from 'antd'
import { useState } from 'react'
import { db, money, nowText, toast, useDb, type Settlement } from '../../state'
import { PageIntro, StatusTag } from '../../ui'

export function AgentCommission() {
  useDb()
  const [tab, setTab] = useState('plan')
  const [amount, setAmount] = useState<number | null>(null)
  const [method, setMethod] = useState('銀行卡（示意）')
  const [opened, setOpened] = useState<Settlement | null>(null)
  const me = db.agents.find((item) => item.id === 'A001')
  const plan = db.plans.find((item) => item.id === 'S1')
  const sample = db.settlements.find((item) => item.status === '預估')

  function submit() {
    if (!amount || amount <= 0) {
      toast('請填大於 0 的金額')
      return
    }
    db.withdraws.unshift({ id: `W${Date.now().toString().slice(-4)}`, amount, method, status: '待審核', at: nowText() })
    setAmount(null)
    toast('已送出提現申請（示意）')
  }

  return (
    <div>
      <PageIntro title="佣金管理" desc="查看方案與結算明細，並提出提現。方案仍由平台決定。" review="點一張結算單看是哪些會員組成佣金。送出提現後，到平台的結算審核通過或拒絕，這份列表會跟著改。" />
      <Tabs activeKey={tab} onChange={setTab} items={[{ key: 'plan', label: '佣金方案' }, { key: 'settlements', label: '結算紀錄' }, { key: 'withdraw', label: '提現申請' }]} />
      {tab === 'plan' && me && plan && sample ? (
        <Card className="plan-card" styles={{ body: { padding: 0 } }}>
          <div className="plan-hero">
            <div>
              <Tag color="blue">平台指定</Tag>
              <Typography.Title level={4} style={{ margin: '10px 0 4px' }}>{plan.name}</Typography.Title>
              <Typography.Text type="secondary">{me.name} · {me.level} · {me.id}</Typography.Text>
            </div>
            <div className="plan-rate">
              <div className="plan-rate-num">{me.rate}</div>
              <div>本組佔成</div>
              <Typography.Text type="secondary">方案區間 {plan.rate}</Typography.Text>
            </div>
          </div>
          <div className="plan-facts">
            <div className="plan-fact"><span>算法</span><strong>{plan.type}</strong></div>
            <div className="plan-fact"><span>週期</span><strong>{plan.cycle}</strong></div>
            <div className="plan-fact"><span>結轉</span><strong>負盈利轉下月</strong></div>
          </div>
          <div className="plan-formula">
            <Typography.Text type="secondary">{sample.period} 試算</Typography.Text>
            <div className="plan-eq">
              <div className="plan-chip"><b>{money(sample.winloss)}</b><span>下線輸贏</span></div>
              <span className="plan-op">×</span>
              <div className="plan-chip"><b>{sample.rate}</b><span>佔成</span></div>
              <span className="plan-op">=</span>
              <div className="plan-chip plan-chip-result"><b>{money(sample.commission)}</b><span>預估佣金</span></div>
            </div>
          </div>
        </Card>
      ) : null}
      {tab === 'plan' ? <Typography.Paragraph type="secondary" style={{ marginTop: 12 }}>此頁不能改方案。若要調整比例，回到平台後台的代理管理。</Typography.Paragraph> : null}
      {tab === 'settlements' ? (
        <Table rowKey="id" pagination={false} dataSource={db.settlements} onRow={(row) => ({ onClick: () => setOpened(row) })} columns={[
          { title: '期間', dataIndex: 'period' },
          { title: '有效投注', dataIndex: 'valid', align: 'right', render: (value: number) => money(value) },
          { title: '下線輸贏', dataIndex: 'winloss', align: 'right', render: (value: number) => money(value) },
          { title: '比例', dataIndex: 'rate' },
          { title: '佣金', dataIndex: 'commission', align: 'right', render: (value: number) => money(value) },
          { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
        ]} />
      ) : null}
      {tab === 'withdraw' ? (
        <>
          <Form layout="inline" onFinish={submit} style={{ marginBottom: 16 }}>
            <Form.Item label="金額"><InputNumber min={0} value={amount} onChange={setAmount} placeholder="例如 10000" /></Form.Item>
            <Form.Item label="收款方式"><Select value={method} onChange={setMethod} style={{ width: 180 }} options={['銀行卡（示意）', '雲錢包（示意）'].map((value) => ({ value, label: value }))} /></Form.Item>
            <Button type="primary" htmlType="submit">送出申請</Button>
          </Form>
          <Table rowKey="id" pagination={false} dataSource={db.withdraws} columns={[
            { title: '單號', dataIndex: 'id' },
            { title: '金額', dataIndex: 'amount', align: 'right', render: (value: number) => money(value) },
            { title: '方式', dataIndex: 'method' },
            { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
            { title: '時間', dataIndex: 'at' },
          ]} />
        </>
      ) : null}
      <Drawer title={opened?.period} open={!!opened} onClose={() => setOpened(null)}>
        <Typography.Paragraph type="secondary">這張單的佣金由下列會員的有效投注與輸贏組成。</Typography.Paragraph>
        {opened?.lines.map((line) => <p key={line.member}>{line.member} · 有效 {money(line.valid)} · 輸贏 {money(line.winloss)}</p>)}
      </Drawer>
    </div>
  )
}
