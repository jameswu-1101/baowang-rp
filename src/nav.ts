export type ConsoleId = 'platform' | 'agent'

export interface NavItem {
  module: string
  label: string
  href?: string
  summary?: string
  children?: NavItem[]
}

function leaf(module: string, label: string, href: string, summary: string): NavItem {
  return { module, label, href, summary }
}

export const platformNav: NavItem[] = [
  leaf('dashboard', '數據總覽', '/platform', '今日營運數字、趨勢、產品占比與異常'),
  {
    module: 'members',
    label: '會員管理',
    children: [
      leaf('members-list', '會員列表', '/platform/members?tab=list', '名單、餘額、狀態與會員詳情'),
      leaf('members-funds', '資金紀錄', '/platform/members?tab=funds', '這位會員的充值、提現與調帳'),
      leaf('members-bets', '投注紀錄', '/platform/members?tab=bets', '各產品的注單與派彩'),
      leaf('members-risks', '風控名單', '/platform/members?tab=risks', '需要人工看過的風險會員'),
      leaf('members-rules', '風控規則', '/platform/members?tab=rules', '只標示、不自動處置的規則'),
    ],
  },
  {
    module: 'finance',
    label: '資金管理',
    children: [
      leaf('finance-deposit', '充值審核', '/platform/finance?tab=deposit', '待審核的充值申請'),
      leaf('finance-withdraw', '提現審核', '/platform/finance?tab=withdraw', '待審核的提現申請'),
      leaf('finance-adjust', '人工調帳', '/platform/finance?tab=adjust', '加點或扣點，並留下原因'),
    ],
  },
  {
    module: 'operations',
    label: '運營管理',
    children: [
      leaf('ops-campaigns', '活動', '/platform/operations?tab=campaigns', '活動檔期與上架狀態'),
      leaf('ops-notices', '公告', '/platform/operations?tab=notices', '站內公告'),
      leaf('ops-marquees', '跑馬燈', '/platform/operations?tab=marquees', '頁面上的跑馬燈'),
      leaf('ops-mails', '站內信', '/platform/operations?tab=mails', '寄給會員的站內信'),
      leaf('ops-banners', 'Banner', '/platform/operations?tab=banners', '首頁與活動版位'),
      leaf('ops-bonus', '彩金紀錄', '/platform/operations?tab=bonus', '彩金與流水'),
      leaf('ops-vip', 'VIP 層級', '/platform/operations?tab=vip', '返水、提現額度與手續費'),
    ],
  },
  {
    module: 'products',
    label: '產品管理',
    children: [
      leaf('products-lines', '產品線', '/platform/products?tab=lines', '產品線開關'),
      leaf('products-venues', '場館', '/platform/products?tab=venues', '各產品線底下的場館'),
      leaf('products-limits', '限紅', '/platform/products?tab=limits', '單注上下限模板'),
      leaf('products-abnormal', '異常注單', '/platform/products?tab=abnormal', '取消或重新結算'),
    ],
  },
  {
    module: 'agents',
    label: '代理管理',
    children: [
      leaf('agents-list', '代理列表', '/platform/agents?tab=agents', '代理帳號與佔成'),
      leaf('agents-plans', '佔成方案', '/platform/agents?tab=plans', '方案只供查看'),
      leaf('agents-domains', '推廣域名', '/platform/agents?tab=domains', '已核准的推廣域名'),
      leaf('agents-payouts', '結算審核', '/platform/agents?tab=payouts', '代理佣金提現'),
      leaf('agents-requests', '域名申請', '/platform/agents?tab=requests', '代理提出的域名申請'),
    ],
  },
  leaf('support', '客服管理', '/platform/support', '即時對話、會員資料、充提與下注紀錄'),
  {
    module: 'reports',
    label: '報表',
    children: [
      leaf('reports-daily', '日報', '/platform/reports?tab=daily', '區間日報，可匯出'),
      leaf('reports-product', '產品', '/platform/reports?tab=product', '各產品的投注與盈虧'),
      leaf('reports-agent', '代理', '/platform/reports?tab=agent', '各代理的業績'),
      leaf('reports-campaign', '活動成本', '/platform/reports?tab=campaign', '活動帶來的成本'),
    ],
  },
  {
    module: 'system',
    label: '系統管理',
    children: [
      leaf('system-admins', '管理員', '/platform/system?tab=admins', '後台帳號'),
      leaf('system-roles', '角色權限', '/platform/system?tab=roles', '角色可勾選的權限'),
      leaf('system-site', '站點設定', '/platform/system?tab=site', '名稱、時區、幣別與維護'),
      leaf('system-sites', '業主站點', '/platform/system?tab=sites', '業主站點清單'),
      leaf('system-channels', '支付通道', '/platform/system?tab=channels', '示意支付通道'),
      leaf('system-audits', '操作日誌', '/platform/system?tab=audits', '後台操作紀錄'),
    ],
  },
]

export const agentNav: NavItem[] = [
  leaf('dashboard', '數據總覽', '/agent', '團隊業績、預估佣金與平台通知'),
  leaf('overview', '代理總覽', '/agent/overview', '下級開戶、下線資金、推廣素材與域名申請'),
  leaf('reports', '報表', '/agent/reports', '輸贏、投注、會員、下級，可匯出目前區間'),
  leaf('commission', '佣金管理', '/agent/commission', '方案、結算明細下鑽與提現申請'),
]

export function navLeaves(items: NavItem[]): NavItem[] {
  return items.flatMap((item) => (item.children?.length ? item.children : item.href ? [item] : []))
}
