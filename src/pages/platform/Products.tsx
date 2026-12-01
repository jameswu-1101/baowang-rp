import { App, Button, Select, Space, Table, Tabs } from 'antd'
import { useState } from 'react'
import { usePageTab } from '../../pageTab'
import { db, money, pushLog, toast, useDb } from '../../state'
import { PageIntro, StatusTag } from '../../ui'

export function PlatformProducts() {
  useDb()
  const { modal } = App.useApp()
  const [tab, setTab] = usePageTab('lines')
  const [line, setLine] = useState('全部')
  const venues = db.venues.filter((venue) => line === '全部' || venue.line === line)

  function settleBet(id: string, cancel: boolean) {
    const item = db.abnormalBets.find((bet) => bet.id === id)
    if (!item || item.status !== '待覆核') return
    item.status = cancel ? '已取消' : '已結算'
    const bet = db.bets.find((entry) => entry.id === item.id)
    if (bet) {
      bet.status = item.status
      if (!cancel) bet.payout = bet.stake
    }
    pushLog(cancel ? '取消注單' : '重新結算', item.id)
    toast(cancel ? `已取消 ${item.id}` : `已重新結算 ${item.id}`)
  }

  function confirmSettle(id: string, cancel: boolean) {
    const item = db.abnormalBets.find((bet) => bet.id === id)
    if (!item || item.status !== '待覆核') return
    modal.confirm({
      title: cancel ? '確認取消注單' : '確認重新結算',
      content: `${item.id}　${item.member}　${item.match}　投注 ${money(item.stake)}`,
      okText: cancel ? '取消注單' : '重新結算',
      cancelText: '返回',
      okButtonProps: cancel ? { danger: true } : undefined,
      onOk: () => settleBet(id, cancel),
    })
  }

  return (
    <div>
      <PageIntro title="產品管理" desc="決定產品線、場館、限紅，以及異常注單。" review="取消或重新結算前會再確認一次，結果會回到投注紀錄。" />
      <Tabs activeKey={tab} onChange={setTab} items={[{ key: 'lines', label: '產品線' }, { key: 'venues', label: '場館' }, { key: 'limits', label: '限紅' }, { key: 'abnormal', label: '異常注單' }]} />
      {tab === 'lines' ? (
        <Table rowKey="id" pagination={false} dataSource={db.lines} columns={[
          { title: '排序', dataIndex: 'sort' },
          { title: '產品線', dataIndex: 'name' },
          { title: '場館數', dataIndex: 'venues' },
          { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          { title: '開關', render: (_, row) => <Button onClick={() => { row.enabled = !row.enabled; row.status = row.enabled ? '啟用' : '停用'; pushLog(row.enabled ? '啟用產品線' : '停用產品線', row.name); toast(`${row.name}已${row.status}`) }}>{row.enabled ? '停用' : '啟用'}</Button> },
        ]} />
      ) : null}
      {tab === 'venues' ? (
        <>
          <Select value={line} onChange={setLine} style={{ width: 160, marginBottom: 12 }} options={['全部', ...db.lines.map((item) => item.name)].map((value) => ({ value, label: value }))} />
          <Table rowKey="id" pagination={false} dataSource={venues} columns={[
            { title: '產品線', dataIndex: 'line' },
            { title: '場館', dataIndex: 'name' },
            { title: '排序', dataIndex: 'sort' },
            { title: '狀態', render: (_, row) => <Select value={row.status} style={{ width: 120 }} options={['啟用', '維護', '停用'].map((value) => ({ value, label: value }))} onChange={(value) => { row.status = value; pushLog('調整場館狀態', `${row.name} ${value}`); toast(`${row.name}已改為${value}`) }} /> },
          ]} />
        </>
      ) : null}
      {tab === 'limits' ? (
        <Table rowKey="id" pagination={false} dataSource={db.limits} columns={[
          { title: '模板', dataIndex: 'name' },
          { title: '單注最低', dataIndex: 'min', align: 'right', render: (value: number) => money(value) },
          { title: '單注最高', dataIndex: 'max', align: 'right', render: (value: number) => money(value) },
          { title: '套用產品', dataIndex: 'lines' },
        ]} />
      ) : null}
      {tab === 'abnormal' ? (
        <Table rowKey="id" pagination={false} dataSource={db.abnormalBets} columns={[
          { title: '單號', dataIndex: 'id' },
          { title: '會員', dataIndex: 'member' },
          { title: '賽事', dataIndex: 'match' },
          { title: '投注', dataIndex: 'stake', align: 'right', render: (value: number) => money(value) },
          { title: '原因', dataIndex: 'reason' },
          { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          { title: '處理', render: (_, row) => row.status === '待覆核' ? <Space><Button onClick={() => confirmSettle(row.id, true)}>取消注單</Button><Button onClick={() => confirmSettle(row.id, false)}>重新結算</Button></Space> : null },
        ]} />
      ) : null}
    </div>
  )
}
