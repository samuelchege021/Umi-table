import {
  DashboardOutlined,
  FileDoneOutlined,
  LogoutOutlined,
  ShoppingCartOutlined,
  StockOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu } from 'antd';
import { Link, Outlet, useLocation } from 'umi';

const { Content, Sider } = Layout;

const menuItems = [
  {
    key: '/overview',
    icon: <DashboardOutlined />,
    label: <Link to="/overview">Overview</Link>,
  },
  {
    key: '/stocks-analysis',
    icon: <StockOutlined />,
    label: <Link to="/stocks-analysis">Stocks Analysis</Link>,
  },
  {
    key: '/orders',
    icon: <ShoppingCartOutlined />,
    label: <Link to="/orders">Orders</Link>,
  },
  {
    key: '/receipts',
    icon: <FileDoneOutlined />,
    label: <Link to="/receipts">Receipts</Link>,
  },
  {
    key: '/user-profiles',
    icon: <UserOutlined />,
    label: <Link to="/user-profiles">User Profiles</Link>,
  },
];

export default function AppLayout() {
  const location = useLocation();

  return (
    <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <Sider
        width={240}
        theme="dark"
        style={{
          background: '#0d1b2a',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 1000,
          overflowY: 'auto',
          boxShadow: '2px 0 16px rgba(0,0,0,0.45)',
        }}
      >
        {/* Logo - Only TRT, exactly as shown in image.png */}
        {/* Logo */}
        <div style={{ padding: '30px 20px 10px' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {/* Gradient T + Pixels */}
            <div style={{ position: 'relative', marginRight: 14 }}>
              {/* Big T */}
              <div
                style={{
                  fontSize: 64,
                  fontWeight: 900,
                  lineHeight: 1,
                  background:
                    'linear-gradient(180deg, #4fd1ff 0%, #1e90ff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                T
              </div>

              <div
                style={{
                  position: 'absolute',
                  top: 18,
                  left: -14,
                  width: 8,
                  height: 8,
                  background: '#4fd1ff',
                  borderRadius: 2,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 32,
                  left: -22,
                  width: 6,
                  height: 6,
                  background: '#3db8ff',
                  borderRadius: 2,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 10,
                  left: 6,
                  width: 6,
                  height: 6,
                  background: '#1e90ff',
                  borderRadius: 2,
                }}
              />
            </div>

            <div>
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 700,
                  color: '#BA8FFA',
                  letterSpacing: 2,
                }}
              >
                TRT
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: '#2fb4e9',
                  letterSpacing: 3,
                  marginTop: 2,
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Menu - Exactly as listed in image.png */}
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          style={{
            background: 'transparent',
            borderRight: 'none',
            padding: '0 8px',
            marginTop: 8,
            fontSize: 15,
            fontWeight: 500,
          }}
        />

        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '20px 16px 28px',
            borderTop: '1px solid rgba(255,255,255,0.10)',
          }}
        >
          <div
            style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: '#ffffff',
                color: '#0d1b2a',
                fontSize: 26,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 16,
                boxShadow: '0 4px 12px rgba(0,0,0,0.25)', // softer, more natural shadow
              }}
            >
              <UserOutlined />
            </div>
            <div>
              <div style={{ color: '#ffffff', fontWeight: 500, fontSize: 16 }}>
                Shepherd Makanza
              </div>
              <div
                style={{
                  color: 'rgba(255,255,255,0.70)',
                  fontSize: 13.5,
                  marginTop: 3,
                }}
              >
                Administrator
              </div>
            </div>
          </div>

          <Button
            type="text"
            danger
            icon={<LogoutOutlined />}
            block
            style={{
              color: '#ff4d4f',
              textAlign: 'left',
              padding: '0 12px',
              height: 44,
              fontSize: 15,
              borderRadius: 6,
            }}
          >
            Logout
          </Button>
        </div>
      </Sider>

      <Layout style={{ marginLeft: 240 }}>
        <Content style={{ padding: '0 24px 24px', background: '#f0f2f5' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
