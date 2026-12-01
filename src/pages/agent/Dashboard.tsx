import { Button, Card, Col, DatePicker, Row, Statistic, Table } from 'antd'
import { useState } from 'react'
import { demoDay, periodKey, rangePresets, type RangeValue } from '../../period'
import { db, money, num, useDb } from '../../state'
import { PageIntro, StatusTag, signedColor } from '../../ui'

export function AgentDashboard() {
  useDb()
  const [range, setRange] = useState<RangeValue>([demoDay, demoDay])
  const month = periodKey(range) === 'month'

  return (
    <div>
      <PageIntro title="數據總覽" desc="華南一組看到的團隊成績。下線輸贏正值表示會員輸、負值表示會員贏。" review="用日期選擇器切換今日與本月。平台通過提現或核准域名後，下面的通知會多一則。" />
      <DatePicker.RangePicker
        value={range}
        allowClear={false}
        presets={rangePresets.filter((item) => item.label === '今日' || item.label === '本月')}
        onChange={(value) => value?.[0] && value[1] && setRange([value[0], value[1]])}
        style={{ marginBottom: 16 }}
      />
      <Row gutter={[12, 12]}>
        <Col xs={12} md={8}><Card><Statistic title="直屬會員" value={num(month ? 128 : 46)} /></Card></Col>
        <Col xs={12} md={8}><Card><Statistic title="團隊會員" value={num(860)} /></Card></Col>
        <Col xs={12} md={8}><Card><Statistic title="有效投注" value={money(month ? 1820000 : 172400)} /></Card></Col>
        <Col xs={12} md={8}><Card><Statistic title="下線輸贏" value={money(month ? 126400 : 9240)} valueStyle={{ color: signedColor(1) }} /></Card></Col>
        <Col xs={12} md={8}><Card><Statistic title="下級代理" value={num(db.subAgents.length)} suffix={`凍結 ${db.subAgents.filter((item) => item.status === '凍結').length}`} /></Card></Col>
        <Col xs={12} md={8}><Card><Statistic title="預估佣金" value={money(month ? 25920 : 1860)} /></Card></Col>
      </Row>
      <Card title="平台通知" style={{ marginTop: 16 }}>
        <Table rowKey="id" pagination={false} dataSource={db.agentNotices} columns={[
          { title: '事項', dataIndex: 'title' },
          { title: '說明', dataIndex: 'text' },
          { title: '狀態', dataIndex: 'read', render: (value: boolean) => <StatusTag value={value ? '已讀' : '未讀'} /> },
          { title: '', render: (_, row) => row.read ? null : <Button onClick={() => { row.read = true }}>標為已讀</Button> },
        ]} />
      </Card>
    </div>
  )
}
