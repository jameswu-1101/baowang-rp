import { Button, Descriptions, Drawer, Form, Input, InputNumber, Modal, Select, Space, Table, Tabs } from 'antd'
import { useState } from 'react'
import { usePageTab } from '../../pageTab'
import { db, money, nextAgentId, notifyAgent, pushLog, toast, useDb, type AgentRow } from '../../state'
import { PageIntro, StatusTag, signedColor } from '../../ui'

export function PlatformAgents() {
  useDb()
  const [tab, setTab] = usePageTab('agents')
  const [selected, setSelected] = useState<AgentRow | null>(null)
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [level, setLevel] = useState('代理')
  const [parent, setParent] = useState('華南一組')
  const [rate, setRate] = useState<number | null>(20)
  const parents = db.agents.filter((item) => item.level !== '代理')

  function saveAgent() {
    if (!name.trim()) {
      toast('請填代理名稱')
      return
    }
    const parentName = level === '總代' ? '—' : level === '直營' ? '平台' : parent
    if (level === '代理' && !parentName) {
      toast('請選上級')
      return
    }
    if (level !== '直營' && (!rate || rate <= 0 || rate > 100)) {
      toast('佔成請填 1 到 100')
      return
    }
    db.agents.unshift({
      id: nextAgentId(),
      name: name.trim(),
      level,
      parent: parentName,
      members: 0,
      rate: level === '直營' ? '—' : `${rate}%`,
      status: '正常',
      monthValid: 0,
      monthProfit: 0,
    })
    setName('')
    setOpen(false)
    pushLog('新增代理', name.trim())
    toast('已新增代理')
  }

  function reviewPayout(id: string, passed: boolean) {
    const item = db.withdraws.find((entry) => entry.id === id)
    if (!item || item.status !== '待審核') return
    item.status = passed ? '已發放' : '已拒絕'
    notifyAgent(passed ? '佣金已發放' : '提現被拒', `${item.id} ${money(item.amount)} ${passed ? '已通過' : '未通過'}`)
    pushLog(passed ? '通過代理提現' : '拒絕代理提現', item.id)
    toast(passed ? `已通過 ${item.id}` : `已拒絕 ${item.id}`)
  }

  function reviewDomain(id: string, passed: boolean) {
    const item = db.domainRequests.find((entry) => entry.id === id)
    if (!item || item.status !== '待審核') return
    item.status = passed ? '已核准' : '已拒絕'
    if (passed) db.domains.unshift({ id: `D${Date.now().toString().slice(-4)}`, host: item.host, agent: item.agent, type: '代理專屬', status: '啟用' })
    notifyAgent(passed ? '域名已核准' : '域名未通過', item.host)
    pushLog(passed ? '核准域名' : '拒絕域名', item.host)
    toast(passed ? `已核准 ${item.host}` : `已拒絕 ${item.host}`)
  }

  return (
    <div>
      <PageIntro title="代理管理" desc="管理代理、佔成與域名，並審核代理的佣金提現和域名申請。" review="結算審核通過或拒絕後，到代理後台的通知和提現列表會看到同一筆結果。佔成方案仍不能在這裡新增。" />
      <Tabs activeKey={tab} onChange={setTab} items={[{ key: 'agents', label: '代理列表' }, { key: 'plans', label: '佔成方案' }, { key: 'domains', label: '推廣域名' }, { key: 'payouts', label: '結算審核' }, { key: 'requests', label: '域名申請' }]} />
      {tab === 'agents' ? (
        <>
          <Space style={{ marginBottom: 12 }}><Button type="primary" onClick={() => setOpen(true)}>新增代理</Button></Space>
          <Table rowKey="id" pagination={false} dataSource={db.agents} onRow={(row) => ({ onClick: () => setSelected(row) })} columns={[
            { title: '編號', dataIndex: 'id' },
            { title: '名稱', dataIndex: 'name' },
            { title: '層級', dataIndex: 'level' },
            { title: '上級', dataIndex: 'parent' },
            { title: '會員', dataIndex: 'members' },
            { title: '佔成', dataIndex: 'rate' },
            { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          ]} />
        </>
      ) : null}
      {tab === 'plans' ? <Table rowKey="id" pagination={false} dataSource={db.plans} columns={[{ title: '方案', dataIndex: 'name' }, { title: '算法', dataIndex: 'type' }, { title: '比例', dataIndex: 'rate' }, { title: '週期', dataIndex: 'cycle' }, { title: '說明', dataIndex: 'note' }]} /> : null}
      {tab === 'domains' ? <Table rowKey="id" pagination={false} dataSource={db.domains} columns={[{ title: '域名', dataIndex: 'host' }, { title: '所屬代理', dataIndex: 'agent' }, { title: '類型', dataIndex: 'type' }, { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> }]} /> : null}
      {tab === 'payouts' ? (
        <Table rowKey="id" pagination={false} dataSource={db.withdraws} columns={[
          { title: '單號', dataIndex: 'id' },
          { title: '金額', dataIndex: 'amount', align: 'right', render: (value: number) => money(value) },
          { title: '方式', dataIndex: 'method' },
          { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          { title: '時間', dataIndex: 'at' },
          { title: '審核', render: (_, row) => row.status === '待審核' ? <Space><Button type="primary" onClick={() => reviewPayout(row.id, true)}>通過</Button><Button danger onClick={() => reviewPayout(row.id, false)}>拒絕</Button></Space> : null },
        ]} />
      ) : null}
      {tab === 'requests' ? (
        <Table rowKey="id" pagination={false} dataSource={db.domainRequests} columns={[
          { title: '代理', dataIndex: 'agent' },
          { title: '申請域名', dataIndex: 'host' },
          { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          { title: '時間', dataIndex: 'at' },
          { title: '審核', render: (_, row) => row.status === '待審核' ? <Space><Button type="primary" onClick={() => reviewDomain(row.id, true)}>核准</Button><Button danger onClick={() => reviewDomain(row.id, false)}>拒絕</Button></Space> : null },
        ]} />
      ) : null}
      <Drawer title={selected?.name} open={!!selected} onClose={() => setSelected(null)}>
        {selected ? (
          <Descriptions column={1} size="small">
            <Descriptions.Item label="編號">{selected.id}</Descriptions.Item>
            <Descriptions.Item label="層級">{selected.level}</Descriptions.Item>
            <Descriptions.Item label="上級">{selected.parent}</Descriptions.Item>
            <Descriptions.Item label="會員">{selected.members}</Descriptions.Item>
            <Descriptions.Item label="佔成">{selected.rate}</Descriptions.Item>
            <Descriptions.Item label="狀態"><StatusTag value={selected.status} /></Descriptions.Item>
            <Descriptions.Item label="本月有效">{money(selected.monthValid)}</Descriptions.Item>
            <Descriptions.Item label="本月盈虧"><span style={{ color: signedColor(selected.monthProfit) }}>{money(selected.monthProfit)}</span></Descriptions.Item>
          </Descriptions>
        ) : null}
      </Drawer>
      <Modal title="新增代理" open={open} onCancel={() => setOpen(false)} onOk={saveAgent} okText="建立">
        <Form layout="vertical">
          <Form.Item label="名稱"><Input value={name} placeholder="例如 廈門分組" onChange={(event) => setName(event.target.value)} /></Form.Item>
          <Form.Item label="層級"><Select value={level} onChange={setLevel} options={['代理', '總代', '直營'].map((value) => ({ value, label: value }))} /></Form.Item>
          {level === '代理' ? <Form.Item label="上級"><Select value={parent} onChange={setParent} options={parents.map((item) => ({ value: item.name, label: item.name }))} /></Form.Item> : null}
          {level !== '直營' ? <Form.Item label="佔成（%）"><InputNumber min={1} max={100} value={rate} onChange={setRate} style={{ width: '100%' }} /></Form.Item> : null}
        </Form>
      </Modal>
    </div>
  )
}
