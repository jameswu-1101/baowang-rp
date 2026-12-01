import { Button, Checkbox, Form, Input, Select, Space, Switch, Table, Tabs } from 'antd'
import { useState } from 'react'
import { usePageTab } from '../../pageTab'
import { db, permLabels, pushLog, toast, useDb } from '../../state'
import { PageIntro, StatusTag } from '../../ui'

export function PlatformSystem() {
  useDb()
  const [tab, setTab] = usePageTab('admins')
  const [site, setSite] = useState({ ...db.site })

  function saveSite() {
    Object.assign(db.site, site)
    pushLog('更新站點設定', db.site.name)
    toast('已儲存站點設定（僅本機示意）')
  }

  return (
    <div>
      <PageIntro title="系統管理" desc="後台帳號、角色權限、業主站點、支付通道與操作日誌。" review="改角色勾選後按儲存，或把站點設成維護。頂端會出現維護提示，日誌會多一筆。" />
      <Tabs activeKey={tab} onChange={setTab} items={[{ key: 'admins', label: '管理員' }, { key: 'roles', label: '角色權限' }, { key: 'site', label: '站點設定' }, { key: 'sites', label: '業主站點' }, { key: 'channels', label: '支付通道' }, { key: 'audits', label: '操作日誌' }]} />
      {tab === 'admins' ? <Table rowKey="id" pagination={false} dataSource={db.admins} columns={[{ title: '帳號', dataIndex: 'name' }, { title: '角色', dataIndex: 'role' }, { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> }, { title: '最後登入', dataIndex: 'last' }]} /> : null}
      {tab === 'roles' ? (
        <div>
          {db.roles.map((role) => (
            <div key={role.id} style={{ marginBottom: 16 }}>
              <b>{role.name}</b>
              <div>{permLabels.map(([key, label]) => <Checkbox key={key} disabled={role.locked} checked={role.perms[key]} onChange={(event) => { role.perms[key] = event.target.checked }}>{label}</Checkbox>)}</div>
            </div>
          ))}
          <Button type="primary" onClick={() => { pushLog('更新角色權限', '運營 / 客服 / 財務 / 風控'); toast('已儲存角色權限（僅本機示意）') }}>儲存權限</Button>
        </div>
      ) : null}
      {tab === 'site' ? (
        <Form layout="vertical" onFinish={saveSite} style={{ maxWidth: 480 }}>
          <Form.Item label="站點名稱"><Input value={site.name} onChange={(event) => setSite({ ...site, name: event.target.value })} /></Form.Item>
          <Form.Item label="時區"><Input value={site.timezone} onChange={(event) => setSite({ ...site, timezone: event.target.value })} /></Form.Item>
          <Form.Item label="預設幣別"><Select value={site.currency} onChange={(value) => setSite({ ...site, currency: value })} options={['CNY', 'USD', 'USDT'].map((value) => ({ value, label: value }))} /></Form.Item>
          <Form.Item label="客服時段"><Input value={site.supportHours} onChange={(event) => setSite({ ...site, supportHours: event.target.value })} /></Form.Item>
          <Form.Item label="站點維護中"><Switch checked={site.maintenance} onChange={(checked) => setSite({ ...site, maintenance: checked })} /></Form.Item>
          <Button type="primary" htmlType="submit">儲存設定</Button>
        </Form>
      ) : null}
      {tab === 'sites' ? <Table rowKey="id" pagination={false} dataSource={db.sites} columns={[{ title: '業主', dataIndex: 'brand' }, { title: '域名', dataIndex: 'domain' }, { title: '幣別', dataIndex: 'currency' }, { title: '開通產品', dataIndex: 'products' }, { title: '平台抽成', dataIndex: 'takeRate' }, { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> }]} /> : null}
      {tab === 'channels' ? (
        <Table rowKey="id" pagination={false} dataSource={db.channels} columns={[
          { title: '通道', dataIndex: 'name' },
          { title: '類型', dataIndex: 'type' },
          { title: '費率', dataIndex: 'fee' },
          { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          { title: '開關', render: (_, row) => <Button onClick={() => { row.status = row.status === '啟用' ? '停用' : '啟用'; pushLog(row.status === '啟用' ? '啟用支付通道' : '停用支付通道', row.name); toast(`${row.name}已${row.status}`) }}>{row.status === '啟用' ? '停用' : '啟用'}</Button> },
        ]} />
      ) : null}
      {tab === 'audits' ? <Table rowKey="id" pagination={{ pageSize: 20, hideOnSinglePage: true }} dataSource={db.audits} columns={[{ title: '時間', dataIndex: 'at' }, { title: '操作者', dataIndex: 'operator' }, { title: '動作', dataIndex: 'action' }, { title: '對象', dataIndex: 'target' }, { title: 'IP', dataIndex: 'ip' }]} /> : null}
      <Space />
    </div>
  )
}
