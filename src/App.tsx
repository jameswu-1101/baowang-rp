import { App as AntdApp, ConfigProvider } from 'antd'
import zhTW from 'antd/locale/zh_TW'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-tw'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Shell } from './layout/Shell'
import { AgentCommission } from './pages/agent/Commission'
import { AgentDashboard } from './pages/agent/Dashboard'
import { AgentOverview } from './pages/agent/Overview'
import { AgentReports } from './pages/agent/Reports'
import { PlatformAgents } from './pages/platform/Agents'
import { PlatformDashboard } from './pages/platform/Dashboard'
import { PlatformFinance } from './pages/platform/Finance'
import { PlatformMembers } from './pages/platform/Members'
import { PlatformOps } from './pages/platform/Ops'
import { PlatformProducts } from './pages/platform/Products'
import { PlatformReports } from './pages/platform/Reports'
import { PlatformSupport } from './pages/platform/Support'
import { PlatformSystem } from './pages/platform/System'
import { SportEvents } from './pages/front/SportEvents'
import { Portal } from './pages/Portal'
import { bindToast } from './state'

dayjs.locale('zh-tw')
dayjs.extend(customParseFormat)

function ToastBridge() {
  const { message } = AntdApp.useApp()
  useEffect(() => {
    bindToast((text) => message.success(text))
  }, [message])
  return null
}

export function App() {
  return (
    <ConfigProvider locale={zhTW} button={{ autoInsertSpace: false }}>
      <AntdApp>
        <ToastBridge />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Portal />} />
            <Route path="/sport" element={<SportEvents />} />
            <Route path="/platform" element={<Shell consoleId="platform" />}>
              <Route index element={<PlatformDashboard />} />
              <Route path="members" element={<PlatformMembers />} />
              <Route path="finance" element={<PlatformFinance />} />
              <Route path="operations" element={<PlatformOps />} />
              <Route path="products" element={<PlatformProducts />} />
              <Route path="agents" element={<PlatformAgents />} />
              <Route path="support" element={<PlatformSupport />} />
              <Route path="reports" element={<PlatformReports />} />
              <Route path="system" element={<PlatformSystem />} />
            </Route>
            <Route path="/agent" element={<Shell consoleId="agent" />}>
              <Route index element={<AgentDashboard />} />
              <Route path="overview" element={<AgentOverview />} />
              <Route path="reports" element={<AgentReports />} />
              <Route path="commission" element={<AgentCommission />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AntdApp>
    </ConfigProvider>
  )
}
