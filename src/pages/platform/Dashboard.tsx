import { Card, Col, DatePicker, Row, Statistic, Table, Tooltip, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { demoDay, periodKey, rangePresets, type RangeValue } from '../../period'
import { money, num } from '../../state'
import { PageIntro, StatusTag, signedColor } from '../../ui'

const packs = {
  today: { fresh: 186, active: 4280, deposit: 1286400, withdraw: 842150, valid: 6420000, profit: 318600 },
  week: { fresh: 1240, active: 18660, deposit: 8422000, withdraw: 6104500, valid: 40120000, profit: 1866400 },
  month: { fresh: 4688, active: 39210, deposit: 28640000, withdraw: 20112000, valid: 128600000, profit: 5420800 },
}
const trend = [
  { label: '11/17', bet: 5200000, profit: 210000 },
  { label: '11/18', bet: 5480000, profit: 186000 },
  { label: '11/19', bet: 6100000, profit: 264000 },
  { label: '11/20', bet: 5720000, profit: -42000 },
  { label: '11/21', bet: 4980000, profit: 158000 },
  { label: '11/22', bet: 6360000, profit: 292000 },
  { label: '11/23', bet: 6420000, profit: 318600 },
]
const mixShares = {
  today: [46, 22, 18, 7, 4, 3],
  week: [42, 24, 19, 8, 4, 3],
  month: [44, 21, 20, 8, 5, 2],
}
const mixNames = ['體育', '真人', '電子', '彩票', '棋牌', '電競']
const alerts = [
  { id: 'A1', level: '高', text: '許安然短時間多次提現', owner: '風控', at: '09:36' },
  { id: 'A2', level: '中', text: '亞洲廳已標成維護', owner: '產品', at: '08:10' },
  { id: 'A3', level: '低', text: '海外A本月盈虧為負', owner: '代理', at: '07:40' },
]
const ranks = [
  { id: 'A004', name: '華北直營', valid: 2460000, profit: 188000 },
  { id: 'A001', name: '華南一組', valid: 1820000, profit: 126400 },
  { id: 'A002', name: '華東二組', valid: 980000, profit: 74200 },
  { id: 'A003', name: '西南三組', valid: 560000, profit: 22800 },
  { id: 'A009', name: '海外A', valid: 120000, profit: -8600 },
]

export function PlatformDashboard() {
  const [range, setRange] = useState<RangeValue>([demoDay, demoDay])
  const raw = periodKey(range)
  const key: 'today' | 'week' | 'month' = raw === 'week' || raw === 'month' ? raw : 'today'
  const pack = packs[key]
  const mix = useMemo(() => {
    const shares = mixShares[key]
    return mixNames.map((name, index) => {
      const share = shares[index]
      return { name, share, amount: Math.round((pack.valid * share) / 100) }
    })
  }, [key, pack.valid])
  const max = Math.max(1, ...trend.flatMap((row) => [row.bet, Math.abs(row.profit)]))

  return (
    <div>
      <PageIntro
        title="數據總覽"
        desc="全站的人、錢與產品分布。盈虧以平台視角計算，正值代表平台獲利。"
        review="用日期選擇器切換今日、近 7 日或本月，上方數字和產品占比都會改。滑過占比可看有效投注額。"
      />
      <DatePicker.RangePicker
        value={range}
        allowClear={false}
        presets={rangePresets.filter((item) => item.label !== '昨日')}
        onChange={(value) => value?.[0] && value[1] && setRange([value[0], value[1]])}
        style={{ marginBottom: 16 }}
      />
      <Row gutter={[12, 12]}>
        <Col xs={12} md={8} lg={4}><Card><Statistic title="新增會員" value={num(pack.fresh)} /></Card></Col>
        <Col xs={12} md={8} lg={4}><Card><Statistic title="活躍會員" value={num(pack.active)} /></Card></Col>
        <Col xs={12} md={8} lg={4}><Card><Statistic title="充值" value={money(pack.deposit)} /></Card></Col>
        <Col xs={12} md={8} lg={4}><Card><Statistic title="提現" value={money(pack.withdraw)} /></Card></Col>
        <Col xs={12} md={8} lg={4}><Card><Statistic title="有效投注" value={money(pack.valid)} /></Card></Col>
        <Col xs={12} md={8} lg={4}><Card><Statistic title="平台盈虧" value={money(pack.profit)} valueStyle={{ color: signedColor(pack.profit) }} /></Card></Col>
      </Row>
      <Row gutter={16} style={{ marginTop: 16 }}>
        <Col xs={24} lg={14}>
          <Card title="近 7 日">
            <Typography.Paragraph type="secondary">深藍是有效投注，金色是平台盈虧。11/20 為會員獲利日。</Typography.Paragraph>
            <div className="chart">
              {trend.map((row) => (
                <div className="chart-col" key={row.label}>
                  <div className="chart-bars">
                    <Tooltip
                      title={
                        <div>
                          <div>{row.label}</div>
                          <div>有效投注 {money(row.bet)}</div>
                          <div>平台盈虧 {money(row.profit)}</div>
                        </div>
                      }
                    >
                      <i style={{ height: `${Math.max(6, (row.bet / max) * 100)}%` }} />
                    </Tooltip>
                    <Tooltip title={`平台盈虧 ${money(row.profit)}`}>
                      <i className={row.profit < 0 ? 'profit neg' : 'profit'} style={{ height: `${Math.max(6, (Math.abs(row.profit) / max) * 100)}%` }} />
                    </Tooltip>
                  </div>
                  <span>{row.label}</span>
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card title="產品占比">
            <Typography.Paragraph type="secondary">以有效投注計算，會跟著日期區間變。</Typography.Paragraph>
            {mix.map((item) => (
              <div className="mix" key={item.name}>
                <b>{item.name}</b>
                <Tooltip title={`${item.name} 有效投注 ${money(item.amount)}`}>
                  <div className="mix-bar"><i style={{ width: `${item.share}%` }} /></div>
                </Tooltip>
                <span>{item.share}%</span>
              </div>
            ))}
          </Card>
        </Col>
      </Row>
      <Row gutter={16} style={{ marginTop: 16 }}>
        <Col xs={24} lg={12}>
          <Card title="待處理異常">
            <Table
              rowKey="id"
              pagination={false}
              dataSource={alerts}
              columns={[
                { title: '程度', dataIndex: 'level', render: (value: string) => <StatusTag value={value === '高' ? '異常' : '觀察'} /> },
                { title: '事項', dataIndex: 'text' },
                { title: '負責', dataIndex: 'owner' },
                { title: '時間', dataIndex: 'at' },
              ]}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="代理業績">
            <Table
              rowKey="id"
              pagination={false}
              dataSource={ranks}
              columns={[
                { title: '代理', dataIndex: 'name' },
                { title: '有效投注', dataIndex: 'valid', align: 'right', render: (value: number) => money(value) },
                { title: '平台盈虧', dataIndex: 'profit', align: 'right', render: (value: number) => <span style={{ color: signedColor(value) }}>{money(value)}</span> },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
