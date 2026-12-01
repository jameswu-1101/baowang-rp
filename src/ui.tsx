import { Alert, Tag, Typography } from 'antd'

const ok = new Set(['正常', '啟用', '已上架', '已結算', '已發放', '已關閉', '完成', '對話中', '上線', '發布中', '播放中', '發布', '開盤', '已核准', '已讀'])
const warn = new Set(['凍結', '維護', '待審核', '待處理', '處理中', '排隊中', '預估', '草稿', '維護中', '觀察', '暫停', '未結算', '待覆核', '待發放', '進行中', '未讀'])
const bad = new Set(['停用', '拒絕', '失敗', '已拒絕', '異常', '已下架', '下線', '關盤', '已取消'])

export function StatusTag({ value }: { value: string }) {
  const color = ok.has(value) ? 'success' : warn.has(value) ? 'warning' : bad.has(value) ? 'error' : 'default'
  return <Tag color={color}>{value}</Tag>
}

export function PageIntro({ title, desc, review }: { title: string; desc: string; review: string }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <Typography.Title level={3} style={{ marginTop: 0, marginBottom: 8 }}>
        {title}
      </Typography.Title>
      <Typography.Paragraph type="secondary" style={{ marginBottom: 8 }}>
        {desc}
      </Typography.Paragraph>
      <Alert type="info" showIcon message={review} />
    </div>
  )
}

export function signedColor(value: number) {
  if (value > 0) return '#389e0d'
  if (value < 0) return '#cf1322'
  return undefined
}
