import { Button, Card, Col, List, Row, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
import { agentNav, navLeaves, platformNav } from '../nav'

export function Portal() {
  const navigate = useNavigate()
  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', padding: 24 }}>
      <Typography.Title level={2}>曜博包網</Typography.Title>
      <Typography.Paragraph type="secondary">
        這是一份可以實際點開的博彩包網需求原型。前台看賽事，平台後台看全站，代理後台看自己的團隊。示意基準日 2026-11-23，重新整理會回到初始內容。
      </Typography.Paragraph>
      <Card title="前台賽事" extra={<Button type="primary" onClick={() => navigate('/sport')}>進入賽事</Button>} style={{ marginBottom: 16 }}>
        <Typography.Paragraph style={{ marginBottom: 0 }}>給會員看的體育賽事。可切滾球、今日、早盤和冠軍，點賠率加入注單。手機與桌機會換版。</Typography.Paragraph>
      </Card>
      <Row gutter={16}>
        <Col xs={24} md={12}>
          <Card title="平台後台" extra={<Button type="primary" onClick={() => navigate('/platform')}>進入平台後台</Button>}>
            <Typography.Paragraph>給平台營運使用，涵蓋會員、資金、活動、產品、代理、客服與系統。</Typography.Paragraph>
            <List
              dataSource={navLeaves(platformNav)}
              renderItem={(item, index) => (
                <List.Item>
                  <List.Item.Meta
                    title={<Button type="link" onClick={() => item.href && navigate(item.href)}>{String(index + 1).padStart(2, '0')} {item.label}</Button>}
                    description={item.summary}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="代理後台" extra={<Button type="primary" onClick={() => navigate('/agent')}>進入代理後台</Button>}>
            <Typography.Paragraph>給代理商使用。這次以「華南一組」的視角檢視團隊、報表與佣金。</Typography.Paragraph>
            <List
              dataSource={navLeaves(agentNav)}
              renderItem={(item, index) => (
                <List.Item>
                  <List.Item.Meta
                    title={<Button type="link" onClick={() => item.href && navigate(item.href)}>{String(index + 1).padStart(2, '0')} {item.label}</Button>}
                    description={item.summary}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
