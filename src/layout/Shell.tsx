import { Button, Layout, Menu, Space, Tag, Typography } from 'antd'
import type { MenuProps } from 'antd'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { agentNav, platformNav, type NavItem } from '../nav'
import { useDb } from '../state'

const { Sider, Header, Content } = Layout

export function Shell({ consoleId }: { consoleId: 'platform' | 'agent' }) {
  const db = useDb()
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const items: NavItem[] = consoleId === 'agent' ? agentNav : platformNav
  const tab = new URLSearchParams(search).get('tab')
  const current = findCurrent(items, pathname, tab) ?? items[0]
  const other = consoleId === 'agent' ? '/platform' : '/agent'
  const otherLabel = consoleId === 'agent' ? '切換到平台後台' : '切換到代理後台'

  return (
    <Layout className="shell-layout">
      <Sider width={232} theme="dark" className="shell-sider">
        <div style={{ padding: '16px 16px 8px' }}>
          <Typography.Title level={4} style={{ margin: 0, color: '#fff' }}>
            曜博包網
          </Typography.Title>
          <Typography.Text style={{ color: '#94a3b8' }}>{consoleId === 'agent' ? '代理後台' : '平台後台'}</Typography.Text>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[current.href ?? pathname]}
          defaultOpenKeys={[]}
          items={toMenuItems(items)}
          onClick={({ key }) => { if (key.startsWith('/')) navigate(key) }}
        />
        <div style={{ padding: 16 }}>
          <Space direction="vertical" style={{ width: '100%' }}>
            <Button block ghost onClick={() => navigate(other)}>
              {otherLabel}
            </Button>
            <Button block type="text" style={{ color: '#cbd5e1' }} onClick={() => navigate('/')}>
              返回入口
            </Button>
          </Space>
        </div>
      </Sider>
      <Layout className="shell-main">
        <Header style={{ background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingInline: 20 }}>
          <Space>
            <Typography.Text strong>{current.label}</Typography.Text>
            <Tag>RP 示意</Tag>
          </Space>
          <Space>
            <Button onClick={() => navigate(other)}>{otherLabel}</Button>
            <Typography.Text type="secondary">{consoleId === 'agent' ? '代理商 · 華南一組' : '平台營運 · demo.ops'}</Typography.Text>
          </Space>
        </Header>
        <Content style={{ padding: 20 }}>
          {db.site.maintenance ? (
            <div style={{ marginBottom: 12 }}>
              <Tag color="warning">站點目前設為維護中。這是系統管理裡的示意開關，前台不會真的關閉。</Tag>
            </div>
          ) : null}
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

function toMenuItems(items: NavItem[]): NonNullable<MenuProps['items']> {
  return items.map((item) => item.children?.length
    ? { key: item.module, label: item.label, children: toMenuItems(item.children) }
    : { key: item.href ?? item.module, label: item.label })
}

function findCurrent(items: NavItem[], pathname: string, tab: string | null): NavItem | undefined {
  for (const item of items) {
    if (item.children?.length) {
      const matched = item.children.find((child) => samePlace(child.href, pathname, tab))
      if (matched) return matched
      if (!tab && item.children.some((child) => child.href?.split('?')[0] === pathname)) return item.children[0]
    } else if (item.href === pathname) {
      return item
    }
  }
  return undefined
}

function samePlace(href: string | undefined, pathname: string, tab: string | null) {
  if (!href) return false
  const [path, query] = href.split('?')
  if (path !== pathname) return false
  const childTab = new URLSearchParams(query || '').get('tab')
  return !childTab || childTab === tab
}
