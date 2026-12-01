import { Button, Card, Col, DatePicker, Row, Statistic, Table, Tabs } from 'antd'
import { useState } from 'react'
import { downloadCsv } from '../../csv'
import { demoDay, periodKey, rangeLabel, rangePresets, type RangeValue } from '../../period'
import { money, toast } from '../../state'
import { PageIntro, signedColor } from '../../ui'

const factor = { today: 1, yesterday: 0.86, week: 6.2, month: 22 }
const winloss = [
  { date: '早盤', valid: 68400, payout: 61200, winloss: 7200 },
  { date: '滾球', valid: 54200, payout: 49800, winloss: 4400 },
  { date: '真人', valid: 32600, payout: 36100, winloss: -3500 },
  { date: '其他', valid: 17200, payout: 16060, winloss: 1140 },
]
const bets = [
  { product: '體育', count: 428, valid: 122600, winloss: 11600 },
  { product: '真人', count: 186, valid: 32600, winloss: -3500 },
  { product: '電子', count: 240, valid: 11200, winloss: 860 },
  { product: '彩票', count: 64, valid: 6000, winloss: 280 },
]
const members = [
  { name: '許安然', count: 36, valid: 48000, winloss: 12600 },
  { name: '林承翰', count: 12, valid: 12600, winloss: 840 },
  { name: '蔡依婷', count: 9, valid: 8400, winloss: -1200 },
  { name: '高子謙', count: 4, valid: 2100, winloss: 360 },
]
const subs = [
  { name: '廣州分組', members: 210, valid: 86500, winloss: 6200 },
  { name: '深圳分組', members: 166, valid: 54200, winloss: -1800 },
  { name: '佛山分組', members: 98, valid: 22100, winloss: 2460 },
  { name: '東莞分組', members: 74, valid: 9800, winloss: 410 },
]

export function AgentReports() {
  const [tab, setTab] = useState('winloss')
  const [range, setRange] = useState<RangeValue>([demoDay, demoDay])
  const scale = factor[periodKey(range)]
  const scaled = (value: number) => Math.round(value * scale)
  const label = rangeLabel(range)
  const rows = tab === 'subs' ? subs : tab === 'members' ? members : tab === 'bets' ? bets : winloss
  const valid = rows.reduce((sum, row) => sum + scaled(row.valid), 0)
  const win = rows.reduce((sum, row) => sum + scaled(row.winloss), 0)

  function exportReport() {
    const title = tab === 'winloss' ? '輸贏報表' : tab === 'bets' ? '投注報表' : tab === 'members' ? '會員報表' : '下級報表'
    let headers: string[]
    let body: (string | number)[][]
    if (tab === 'winloss') {
      headers = ['區段', '有效投注', '派彩', '輸贏']
      body = winloss.map((row) => [row.date, scaled(row.valid), scaled(row.payout), scaled(row.winloss)])
    } else if (tab === 'bets') {
      headers = ['產品', '注單數', '有效投注', '輸贏']
      body = bets.map((row) => [row.product, scaled(row.count), scaled(row.valid), scaled(row.winloss)])
    } else if (tab === 'members') {
      headers = ['會員', '注單數', '有效投注', '輸贏']
      body = members.map((row) => [row.name, scaled(row.count), scaled(row.valid), scaled(row.winloss)])
    } else {
      headers = ['下級', '會員', '有效投注', '輸贏']
      body = subs.map((row) => [row.name, row.members, scaled(row.valid), scaled(row.winloss)])
    }
    const totals = body.reduce<number[]>((sum, row) => row.slice(1).map((value, index) => sum[index] + Number(value)), headers.slice(1).map(() => 0))
    downloadCsv(`華南一組-${title}-${label}.csv`, [['代理', '華南一組'], ['報表', title], ['區間', label], [], headers, ...body, ['合計', ...totals]])
    toast(`已匯出${title}（${label}）`)
  }

  return (
    <div>
      <PageIntro title="報表" desc="華南一組的輸贏、投注、會員與下級。匯出的是目前畫面上的區間。" review="用日期選擇器改區間，數字會跟著變，再按匯出。" />
      <Tabs activeKey={tab} onChange={setTab} items={[{ key: 'winloss', label: '輸贏報表' }, { key: 'bets', label: '投注報表' }, { key: 'members', label: '會員報表' }, { key: 'subs', label: '下級報表' }]} />
      <DatePicker.RangePicker value={range} allowClear={false} presets={rangePresets} onChange={(value) => value?.[0] && value[1] && setRange([value[0], value[1]])} style={{ marginRight: 12 }} />
      <Button type="primary" onClick={exportReport}>匯出報表</Button>
      <Row gutter={12} style={{ margin: '16px 0' }}>
        <Col span={8}><Card><Statistic title="有效投注" value={money(valid)} /></Card></Col>
        <Col span={8}><Card><Statistic title="下線輸贏" value={money(win)} valueStyle={{ color: signedColor(win) }} /></Card></Col>
      </Row>
      {tab === 'winloss' ? <Table rowKey="date" pagination={false} dataSource={winloss} columns={[{ title: '區段', dataIndex: 'date' }, { title: '有效投注', dataIndex: 'valid', align: 'right', render: (value: number) => money(scaled(value)) }, { title: '派彩', dataIndex: 'payout', align: 'right', render: (value: number) => money(scaled(value)) }, { title: '輸贏', dataIndex: 'winloss', align: 'right', render: (value: number) => <span style={{ color: signedColor(value) }}>{money(scaled(value))}</span> }]} /> : null}
      {tab === 'bets' ? <Table rowKey="product" pagination={false} dataSource={bets} columns={[{ title: '產品', dataIndex: 'product' }, { title: '注單數', dataIndex: 'count', align: 'right', render: (value: number) => scaled(value) }, { title: '有效投注', dataIndex: 'valid', align: 'right', render: (value: number) => money(scaled(value)) }, { title: '輸贏', dataIndex: 'winloss', align: 'right', render: (value: number) => <span style={{ color: signedColor(value) }}>{money(scaled(value))}</span> }]} /> : null}
      {tab === 'members' ? <Table rowKey="name" pagination={false} dataSource={members} columns={[{ title: '會員', dataIndex: 'name' }, { title: '注單數', dataIndex: 'count', align: 'right', render: (value: number) => scaled(value) }, { title: '有效投注', dataIndex: 'valid', align: 'right', render: (value: number) => money(scaled(value)) }, { title: '輸贏', dataIndex: 'winloss', align: 'right', render: (value: number) => <span style={{ color: signedColor(value) }}>{money(scaled(value))}</span> }]} /> : null}
      {tab === 'subs' ? <Table rowKey="name" pagination={false} dataSource={subs} columns={[{ title: '下級', dataIndex: 'name' }, { title: '會員', dataIndex: 'members' }, { title: '有效投注', dataIndex: 'valid', align: 'right', render: (value: number) => money(scaled(value)) }, { title: '輸贏', dataIndex: 'winloss', align: 'right', render: (value: number) => <span style={{ color: signedColor(value) }}>{money(scaled(value))}</span> }]} /> : null}
    </div>
  )
}
