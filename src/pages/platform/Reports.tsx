import { Button, Card, Col, DatePicker, Row, Statistic, Table, Tabs } from 'antd'
import { useState } from 'react'
import { usePageTab } from '../../pageTab'
import { downloadCsv } from '../../csv'
import { demoDay, periodKey, rangeLabel, rangePresets, type RangeValue } from '../../period'
import { money, toast } from '../../state'
import { PageIntro, signedColor } from '../../ui'

const factor = { today: 1, yesterday: 1, week: 6.2, month: 22 }
const daily = [
  { name: '11/23', deposit: 1286400, withdraw: 842150, valid: 6420000, profit: 318600 },
  { name: '11/22', deposit: 1162000, withdraw: 790400, valid: 6360000, profit: 292000 },
  { name: '11/21', deposit: 980000, withdraw: 860200, valid: 4980000, profit: 158000 },
]
const products = [
  { name: '體育', valid: 2953200, profit: 168400 },
  { name: '真人', valid: 1412400, profit: 62400 },
  { name: '電子', valid: 1155600, profit: 48600 },
  { name: '彩票', valid: 449400, profit: 18200 },
  { name: '其他', valid: 449400, profit: 21000 },
]
const agents = [
  { name: '華北直營', valid: 2460000, profit: 188000 },
  { name: '華南一組', valid: 1820000, profit: 126400 },
  { name: '華東二組', valid: 980000, profit: 74200 },
  { name: '西南三組', valid: 560000, profit: 22800 },
]
const campaigns = [
  { name: '週週體育返水', cost: 86400, joined: 1860 },
  { name: '新會員首存', cost: 42800, joined: 426 },
  { name: '真人連勝', cost: 0, joined: 96 },
]

export function PlatformReports() {
  const [tab, setTab] = usePageTab('daily')
  const [range, setRange] = useState<RangeValue>([demoDay, demoDay])
  const scale = factor[periodKey(range)]
  const scaled = (value: number) => Math.round(value * scale)
  const label = rangeLabel(range)

  function exportReport() {
    const title = tab === 'daily' ? '日報' : tab === 'product' ? '產品' : tab === 'agent' ? '代理' : '活動成本'
    let headers: string[]
    let body: (string | number)[][]
    if (tab === 'daily') {
      headers = ['日期', '充值', '提現', '有效投注', '平台盈虧']
      body = daily.map((row) => [row.name, scaled(row.deposit), scaled(row.withdraw), scaled(row.valid), scaled(row.profit)])
    } else if (tab === 'product') {
      headers = ['產品', '有效投注', '平台盈虧']
      body = products.map((row) => [row.name, scaled(row.valid), scaled(row.profit)])
    } else if (tab === 'agent') {
      headers = ['代理', '有效投注', '平台盈虧']
      body = agents.map((row) => [row.name, scaled(row.valid), scaled(row.profit)])
    } else {
      headers = ['活動', '發放成本', '參加人數']
      body = campaigns.map((row) => [row.name, scaled(row.cost), scaled(row.joined)])
    }
    downloadCsv(`平台-${title}-${label}.csv`, [headers, ...body])
    toast(`已匯出${title}（${label}）`)
  }

  const profitRows = tab === 'product' ? products : tab === 'agent' ? agents : daily
  const profit = tab === 'campaign' ? campaigns.reduce((sum, row) => sum + scaled(row.cost), 0) : profitRows.reduce((sum, row) => sum + scaled(row.profit), 0)

  return (
    <div>
      <PageIntro title="報表" desc="平台自己的日報、產品、代理和活動成本。數字會跟著日期區間放大。" review="用日期選擇器選區間後按匯出。活動成本是平台支出。" />
      <Tabs activeKey={tab} onChange={setTab} items={[{ key: 'daily', label: '日報' }, { key: 'product', label: '產品' }, { key: 'agent', label: '代理' }, { key: 'campaign', label: '活動成本' }]} />
      <DatePicker.RangePicker value={range} allowClear={false} presets={rangePresets.filter((item) => item.label !== '昨日')} onChange={(value) => value?.[0] && value[1] && setRange([value[0], value[1]])} style={{ marginRight: 12 }} />
      <Button type="primary" onClick={exportReport}>匯出報表</Button>
      <Row style={{ margin: '16px 0' }}><Col span={8}><Card><Statistic title={tab === 'campaign' ? '活動成本' : '平台盈虧'} value={money(profit)} valueStyle={{ color: tab === 'campaign' ? '#cf1322' : signedColor(profit) }} /></Card></Col></Row>
      {tab === 'daily' ? <Table rowKey="name" pagination={false} dataSource={daily} columns={[{ title: '日期', dataIndex: 'name' }, { title: '充值', dataIndex: 'deposit', align: 'right', render: (value: number) => money(scaled(value)) }, { title: '提現', dataIndex: 'withdraw', align: 'right', render: (value: number) => money(scaled(value)) }, { title: '有效投注', dataIndex: 'valid', align: 'right', render: (value: number) => money(scaled(value)) }, { title: '平台盈虧', dataIndex: 'profit', align: 'right', render: (value: number) => <span style={{ color: signedColor(value) }}>{money(scaled(value))}</span> }]} /> : null}
      {tab === 'product' || tab === 'agent' ? <Table rowKey="name" pagination={false} dataSource={tab === 'product' ? products : agents} columns={[{ title: tab === 'product' ? '產品' : '代理', dataIndex: 'name' }, { title: '有效投注', dataIndex: 'valid', align: 'right', render: (value: number) => money(scaled(value)) }, { title: '平台盈虧', dataIndex: 'profit', align: 'right', render: (value: number) => <span style={{ color: signedColor(value) }}>{money(scaled(value))}</span> }]} /> : null}
      {tab === 'campaign' ? <Table rowKey="name" pagination={false} dataSource={campaigns} columns={[{ title: '活動', dataIndex: 'name' }, { title: '發放成本', dataIndex: 'cost', align: 'right', render: (value: number) => money(scaled(value)) }, { title: '參加人數', dataIndex: 'joined', align: 'right', render: (value: number) => scaled(value).toLocaleString('zh-Hant') }]} /> : null}
    </div>
  )
}
