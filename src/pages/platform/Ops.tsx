import { Button, DatePicker, Drawer, Form, Input, InputNumber, Modal, Select, Space, Table, Tabs, Typography } from 'antd'
import { useState } from 'react'
import { usePageTab } from '../../pageTab'
import type { RangeValue } from '../../period'
import { db, money, nowText, num, pushLog, toast, useDb, type Campaign } from '../../state'
import { PageIntro, StatusTag } from '../../ui'

export function PlatformOps() {
  useDb()
  const [tab, setTab] = usePageTab('campaigns')
  const [creating, setCreating] = useState('')
  const [selected, setSelected] = useState<Campaign | null>(null)
  const [name, setName] = useState('')
  const [type, setType] = useState('活動')
  const [period, setPeriod] = useState<RangeValue | null>(null)
  const [title, setTitle] = useState('')
  const [audience, setAudience] = useState('全體會員')
  const [pinned, setPinned] = useState('一般')
  const [text, setText] = useState('')
  const [pages, setPages] = useState('全站')
  const [target, setTarget] = useState('全體會員')
  const [slot, setSlot] = useState('首頁頂部')
  const [order, setOrder] = useState<number | null>(1)
  const [vip, setVip] = useState(() => db.vipLevels.map((item) => ({ ...item })))

  function saveCampaign() {
    if (!name.trim() || !period) {
      toast('請填活動名稱與檔期')
      return
    }
    db.campaigns.unshift({
      id: `C${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      type,
      period: `${period[0].format('YYYY-MM-DD')} 至 ${period[1].format('YYYY-MM-DD')}`,
      joined: 0,
      status: '草稿',
      rule: '新建的示意活動，尚未寫詳細規則。',
    })
    setName('')
    setPeriod(null)
    setCreating('')
    pushLog('新增活動', db.campaigns[0].name)
    toast('已新增活動草稿')
  }

  function saveNotice() {
    if (!title.trim()) {
      toast('請填公告標題')
      return
    }
    db.notices.unshift({ id: `N${Date.now().toString().slice(-4)}`, title: title.trim(), audience, pinned, status: '發布中' })
    setTitle('')
    setCreating('')
    pushLog('新增公告', db.notices[0].title)
    toast('已新增公告')
  }

  function saveMarquee() {
    if (!text.trim()) {
      toast('請填跑馬燈內容')
      return
    }
    db.marquees.unshift({ id: `Q${Date.now().toString().slice(-4)}`, text: text.trim(), pages, status: '播放中' })
    setText('')
    setCreating('')
    pushLog('新增跑馬燈', db.marquees[0].text)
    toast('已新增跑馬燈')
  }

  function saveMail() {
    if (!title.trim() || !target.trim()) {
      toast('請填主旨與對象')
      return
    }
    db.mails.unshift({ id: `I${Date.now().toString().slice(-4)}`, title: title.trim(), target: target.trim(), sentAt: nowText(), readRate: '0%' })
    setTitle('')
    setCreating('')
    pushLog('寄出站內信', db.mails[0].title)
    toast('已寄出站內信')
  }

  function saveBanner() {
    if (!title.trim() || !order || !Number.isInteger(order) || order < 1) {
      toast('請填標題，排序需為 1 以上的整數')
      return
    }
    db.banners.unshift({ id: `BN${Date.now().toString().slice(-4)}`, slot, title: title.trim(), order, status: '上線' })
    setTitle('')
    setOrder(1)
    setCreating('')
    pushLog('新增 Banner', db.banners[0].title)
    toast('已新增 Banner')
  }

  function saveVip() {
    if (vip.some((item) => item.validBet < 0 || item.withdrawDaily < 0)) {
      toast('流水和每日提現額度請填 0 以上的數字')
      return
    }
    if (vip[0].validBet !== 0) {
      toast('普通等級的流水固定為 0')
      return
    }
    for (let index = 1; index < vip.length; index += 1) {
      if (vip[index].validBet <= vip[index - 1].validBet) {
        toast(`${vip[index].level} 的流水必須高於 ${vip[index - 1].level}`)
        return
      }
    }
    vip.forEach((item, index) => {
      db.vipLevels[index].validBet = item.validBet
      db.vipLevels[index].rebate = item.rebate.trim() || '0%'
      db.vipLevels[index].withdrawDaily = item.withdrawDaily
      db.vipLevels[index].fee = item.fee.trim() || '0%'
    })
    pushLog('更新 VIP 層級', db.vipLevels.map((item) => `${item.level} ${item.rebate}`).join('、'))
    toast('已儲存 VIP 層級，升級差額、返水與提現額度會一起更新')
  }

  function payBonus(id: string) {
    const claim = db.bonusClaims.find((item) => item.id === id)
    if (!claim || claim.status === '已發放') return
    claim.status = '已發放'
    const member = db.members.find((item) => item.name === claim.member)
    if (member) member.balance += claim.amount
    db.funds.unshift({ id: claim.id, member: claim.member, type: '彩金', amount: claim.amount, channel: claim.campaign, status: '完成', at: nowText() })
    pushLog('發放彩金', `${claim.member} ${claim.campaign}`)
    toast(`已發放${claim.member}的彩金`)
  }

  const modalTitle: Record<string, string> = { campaign: '新增活動', notice: '新增公告', marquee: '新增跑馬燈', mail: '新增站內信', banner: '新增 Banner' }

  return (
    <div>
      <PageIntro title="運營管理" desc="管理活動、公告、彩金流水，以及每一級 VIP 的返水、提現額度和手續費。" review="彩金按發放後會進會員餘額。VIP 仍是固定六級，只改門檻和待遇。" />
      <Tabs
        activeKey={tab}
        onChange={setTab}
        items={[
          { key: 'campaigns', label: '活動' },
          { key: 'notices', label: '公告' },
          { key: 'marquees', label: '跑馬燈' },
          { key: 'mails', label: '站內信' },
          { key: 'banners', label: 'Banner' },
          { key: 'bonus', label: '彩金紀錄' },
          { key: 'vip', label: 'VIP 層級' },
        ]}
      />
      {tab === 'campaigns' ? (
        <>
          <Space style={{ marginBottom: 12 }}><Button type="primary" onClick={() => setCreating('campaign')}>新增活動</Button></Space>
          <Table rowKey="id" dataSource={db.campaigns} pagination={false} onRow={(row) => ({ onClick: () => setSelected(row) })} columns={[
            { title: '活動', dataIndex: 'name' },
            { title: '類型', dataIndex: 'type' },
            { title: '檔期', dataIndex: 'period' },
            { title: '參加人數', dataIndex: 'joined', align: 'right', render: (value: number) => num(value) },
            { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
            { title: '操作', render: (_, row) => row.status === '已下架' ? null : <Button onClick={(event) => { event.stopPropagation(); row.status = row.status === '已上架' ? '草稿' : '已上架'; pushLog(row.status === '已上架' ? '上架活動' : '改為草稿', row.name); toast(`${row.name}已改為${row.status}`) }}>{row.status === '已上架' ? '改為草稿' : '上架'}</Button> },
          ]} />
        </>
      ) : null}
      {tab === 'notices' ? <><Space style={{ marginBottom: 12 }}><Button type="primary" onClick={() => setCreating('notice')}>新增公告</Button></Space><Table rowKey="id" pagination={false} dataSource={db.notices} columns={[{ title: '標題', dataIndex: 'title' }, { title: '對象', dataIndex: 'audience' }, { title: '置頂', dataIndex: 'pinned' }, { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> }]} /></> : null}
      {tab === 'marquees' ? <><Space style={{ marginBottom: 12 }}><Button type="primary" onClick={() => setCreating('marquee')}>新增跑馬燈</Button></Space><Table rowKey="id" pagination={false} dataSource={db.marquees} columns={[{ title: '內容', dataIndex: 'text' }, { title: '出現位置', dataIndex: 'pages' }, { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> }]} /></> : null}
      {tab === 'mails' ? <><Space style={{ marginBottom: 12 }}><Button type="primary" onClick={() => setCreating('mail')}>新增站內信</Button></Space><Table rowKey="id" pagination={false} dataSource={db.mails} columns={[{ title: '主旨', dataIndex: 'title' }, { title: '對象', dataIndex: 'target' }, { title: '寄出時間', dataIndex: 'sentAt' }, { title: '已讀', dataIndex: 'readRate' }]} /></> : null}
      {tab === 'banners' ? <><Space style={{ marginBottom: 12 }}><Button type="primary" onClick={() => setCreating('banner')}>新增 Banner</Button></Space><Table rowKey="id" pagination={false} dataSource={db.banners} columns={[{ title: '版位', dataIndex: 'slot' }, { title: '標題', dataIndex: 'title' }, { title: '排序', dataIndex: 'order' }, { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> }]} /></> : null}
      {tab === 'bonus' ? (
        <Table rowKey="id" pagination={false} dataSource={db.bonusClaims} columns={[
          { title: '會員', dataIndex: 'member' },
          { title: '活動', dataIndex: 'campaign' },
          { title: '彩金', dataIndex: 'amount', align: 'right', render: (value: number) => money(value) },
          { title: '尚需流水', align: 'right', render: (_, row) => money(Math.max(0, row.rolloverNeed - row.rolloverDone)) },
          { title: '狀態', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          { title: '操作', render: (_, row) => row.status === '已發放' ? null : <Button onClick={() => payBonus(row.id)}>發放</Button> },
        ]} />
      ) : null}
      {tab === 'vip' ? (
        <Form layout="vertical" onFinish={saveVip}>
          <Typography.Paragraph type="secondary">流水是累計有效投注。返水、每日提現額度與手續費跟著等級走，不能在這裡新增等級。</Typography.Paragraph>
          <Table rowKey="level" pagination={false} dataSource={vip} columns={[
            { title: '等級', dataIndex: 'level' },
            { title: '累計流水', render: (_, row, index) => <InputNumber disabled={index === 0} min={0} value={row.validBet} onChange={(value) => setVip(vip.map((item, itemIndex) => itemIndex === index ? { ...item, validBet: Number(value) } : item))} /> },
            { title: '返水', render: (_, row, index) => <Input value={row.rebate} onChange={(event) => setVip(vip.map((item, itemIndex) => itemIndex === index ? { ...item, rebate: event.target.value } : item))} /> },
            { title: '每日提現', render: (_, row, index) => <InputNumber min={0} value={row.withdrawDaily} onChange={(value) => setVip(vip.map((item, itemIndex) => itemIndex === index ? { ...item, withdrawDaily: Number(value) } : item))} /> },
            { title: '手續費', render: (_, row, index) => <Input value={row.fee} onChange={(event) => setVip(vip.map((item, itemIndex) => itemIndex === index ? { ...item, fee: event.target.value } : item))} /> },
          ]} />
          <Button type="primary" htmlType="submit" style={{ marginTop: 12 }}>儲存層級</Button>
        </Form>
      ) : null}
      <Modal title={modalTitle[creating] ?? ''} open={!!creating} onCancel={() => setCreating('')} onOk={creating === 'campaign' ? saveCampaign : creating === 'notice' ? saveNotice : creating === 'marquee' ? saveMarquee : creating === 'mail' ? saveMail : saveBanner} okText="建立">
        {creating === 'campaign' ? (
          <Form layout="vertical">
            <Form.Item label="名稱"><Input value={name} onChange={(event) => setName(event.target.value)} /></Form.Item>
            <Form.Item label="類型"><Select value={type} onChange={setType} options={['活動', '返水', '首存'].map((value) => ({ value, label: value }))} /></Form.Item>
            <Form.Item label="檔期"><DatePicker.RangePicker value={period} onChange={(value) => setPeriod(value?.[0] && value[1] ? [value[0], value[1]] : null)} /></Form.Item>
          </Form>
        ) : null}
        {creating === 'notice' ? (
          <Form layout="vertical">
            <Form.Item label="標題"><Input value={title} onChange={(event) => setTitle(event.target.value)} /></Form.Item>
            <Form.Item label="對象"><Select value={audience} onChange={setAudience} options={['全體會員', '體育會員', '全體代理'].map((value) => ({ value, label: value }))} /></Form.Item>
            <Form.Item label="置頂"><Select value={pinned} onChange={setPinned} options={['一般', '置頂'].map((value) => ({ value, label: value }))} /></Form.Item>
          </Form>
        ) : null}
        {creating === 'marquee' ? (
          <Form layout="vertical">
            <Form.Item label="內容"><Input.TextArea value={text} onChange={(event) => setText(event.target.value)} /></Form.Item>
            <Form.Item label="出現位置"><Select value={pages} onChange={setPages} options={['全站', '首頁', '首頁、體育'].map((value) => ({ value, label: value }))} /></Form.Item>
          </Form>
        ) : null}
        {creating === 'mail' ? (
          <Form layout="vertical">
            <Form.Item label="主旨"><Input value={title} onChange={(event) => setTitle(event.target.value)} /></Form.Item>
            <Form.Item label="對象"><Input value={target} onChange={(event) => setTarget(event.target.value)} /></Form.Item>
          </Form>
        ) : null}
        {creating === 'banner' ? (
          <Form layout="vertical">
            <Form.Item label="版位"><Select value={slot} onChange={setSlot} options={['首頁頂部', '體育頁'].map((value) => ({ value, label: value }))} /></Form.Item>
            <Form.Item label="標題"><Input value={title} onChange={(event) => setTitle(event.target.value)} /></Form.Item>
            <Form.Item label="排序"><InputNumber min={1} value={order} onChange={setOrder} /></Form.Item>
          </Form>
        ) : null}
      </Modal>
      <Drawer title={selected?.name} open={!!selected} onClose={() => setSelected(null)}>
        {selected ? (
          <div>
            <p>類型 {selected.type}</p>
            <p>檔期 {selected.period}</p>
            <p>狀態 <StatusTag value={selected.status} /></p>
            <p>參加 {num(selected.joined)}</p>
            <p>{selected.rule}</p>
          </div>
        ) : null}
      </Drawer>
    </div>
  )
}
