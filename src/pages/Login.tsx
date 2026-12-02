import { App as AntdApp, Button, Card, Form, Input, Typography } from 'antd'
import { login } from '../auth'

export function Login() {
  const { message } = AntdApp.useApp()
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#f5f5f5', padding: 24 }}>
      <Card title="曜博包網" style={{ width: '100%', maxWidth: 380 }}>
        <Typography.Paragraph type="secondary">登入後可選擇進入平台後台或代理後台。</Typography.Paragraph>
        <Form
          layout="vertical"
          onFinish={(values: { username: string; password: string }) => {
            if (!login(values.username, values.password)) message.error('帳號或密碼錯誤')
          }}
        >
          <Form.Item name="username" label="帳號" rules={[{ required: true, message: '請輸入帳號' }]}>
            <Input autoFocus autoComplete="username" />
          </Form.Item>
          <Form.Item name="password" label="密碼" rules={[{ required: true, message: '請輸入密碼' }]}>
            <Input.Password autoComplete="current-password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>登入</Button>
        </Form>
      </Card>
    </div>
  )
}
