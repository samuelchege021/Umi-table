import {
  BellOutlined,
  DownloadOutlined,
  ExportOutlined,
  RightOutlined,
  SearchOutlined,
  SettingOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import {
  Button,
  Card,
  Col,
  Dropdown,
  Input,
  Menu,
  Row,
  Select,
  Space,
  Tabs,
  Typography,
} from 'antd';
import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useMemo, useState } from 'react';
import * as XLSX from 'xlsx';

const { Text } = Typography;

type DataItem = {
  key: string;
  itemCode: string;
  itemName: string;
  uom: string;
  onHand: number;
  requiredStock: number;
  riskOfExpiry: number;
  orderSatisfaction: number;
  category?: string; // optional – can be used later
};

export default function StocksAnalysis() {
  const [activeTab, setActiveTab] = useState('raw');
  const [selectedEntity, setSelectedEntity] = useState('south-africa');

  // Filter states (shared across tabs)
  const [searchText, setSearchText] = useState<string>('');
  const [selectedSatisfaction, setSelectedSatisfaction] = useState<
    number | undefined
  >(undefined);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(
    undefined,
  );

  /* ---------------- DATA ---------------- */

  const rawMaterialsData: DataItem[] = [
    {
      key: '1',
      itemCode: 'III1246',
      itemName: 'Distilled Coconut Fatty Acid',
      uom: 'kg',
      onHand: 425,
      requiredStock: 400,
      riskOfExpiry: 0,
      orderSatisfaction: 50,
    },
    {
      key: '2',
      itemCode: 'III1391',
      itemName: 'Sodium Xylene Sulphonate',
      uom: 'kg',
      onHand: 390,
      requiredStock: 200,
      riskOfExpiry: 182,
      orderSatisfaction: 95,
    },
    {
      key: '3',
      itemCode: 'III5678',
      itemName: 'Palm Kernel Oil',
      uom: 'kg',
      onHand: 120,
      requiredStock: 300,
      riskOfExpiry: 45,
      orderSatisfaction: 40,
    },
  ];

  const productsData: DataItem[] = [
    {
      key: 'p1',
      itemCode: 'P001',
      itemName: 'Sunlight Liquid Dishwashing',
      uom: 'bottles',
      onHand: 12000,
      requiredStock: 15000,
      riskOfExpiry: 300,
      orderSatisfaction: 80,
    },
    {
      key: 'p2',
      itemCode: 'P002',
      itemName: 'Omo Auto Washing Powder',
      uom: 'kg',
      onHand: 8500,
      requiredStock: 10000,
      riskOfExpiry: 120,
      orderSatisfaction: 92,
    },
    {
      key: 'p3',
      itemCode: 'P003',
      itemName: 'Dove Beauty Bar',
      uom: 'pcs',
      onHand: 45000,
      requiredStock: 40000,
      riskOfExpiry: 0,
      orderSatisfaction: 65,
    },
  ];

  const activeData = activeTab === 'raw' ? rawMaterialsData : productsData;

  const filteredData = useMemo(() => {
    return activeData.filter((item) => {
      const matchesSearch =
        !searchText ||
        item.itemCode.toLowerCase().includes(searchText.toLowerCase()) ||
        item.itemName.toLowerCase().includes(searchText.toLowerCase());

      const matchesSatisfaction =
        selectedSatisfaction === undefined ||
        item.orderSatisfaction === selectedSatisfaction;

      const matchesProduct =
        !selectedProduct ||
        item.itemName.toLowerCase().includes(selectedProduct.toLowerCase());

      return matchesSearch && matchesSatisfaction && matchesProduct;
    });
  }, [activeData, searchText, selectedSatisfaction, selectedProduct]);

  const handleExportExcel = () => {
    const exportData = filteredData.map((item) => ({
      'Item Code': item.itemCode,
      'Item Name': item.itemName,
      UoM: item.uom,
      'On-Hand': item.onHand,
      'Required Stock': item.requiredStock,
      'Risk of Expiry': item.riskOfExpiry,
      'Order Satisfaction (%)': item.orderSatisfaction,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      activeTab === 'raw' ? 'Raw Materials' : 'Products',
    );

    const excelBuffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array',
    });
    const fileData = new Blob([excelBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    saveAs(
      fileData,
      `${activeTab === 'raw' ? 'Raw_Materials' : 'Products'}_Analysis.xlsx`,
    );
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();

    const tableColumn = [
      'Item Code',
      'Item Name',
      'UoM',
      'On-Hand',
      'Required',
      'Risk of Expiry',
      'Order Satisfaction (%)',
    ];

    const tableRows = filteredData.map((item) => [
      item.itemCode,
      item.itemName,
      item.uom,
      item.onHand,
      item.requiredStock,
      item.riskOfExpiry,
      item.orderSatisfaction + '%',
    ]);

    doc.text(
      activeTab === 'raw'
        ? 'Raw Materials Analysis Report'
        : 'Products Analysis Report',
      14,
      15,
    );

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });

    doc.save(
      `${activeTab === 'raw' ? 'Raw_Materials' : 'Products'}_Analysis.pdf`,
    );
  };

  const columns: ProColumns<DataItem>[] = [
    { title: 'Item Code', dataIndex: 'itemCode', width: 120 },
    { title: 'Item Name', dataIndex: 'itemName', width: 300 },
    { title: 'UoM', dataIndex: 'uom', width: 90, align: 'center' },
    { title: 'On-Hand', dataIndex: 'onHand', width: 120, align: 'right' },
    {
      title: 'Required Stock',
      dataIndex: 'requiredStock',
      width: 150,
      align: 'right',
    },
    {
      title: 'Risk of Expiry',
      dataIndex: 'riskOfExpiry',
      width: 150,
      align: 'right',
    },
    {
      title: 'Order Satisfaction',
      dataIndex: 'orderSatisfaction',
      width: 180,
      align: 'center',
      render: (_, record) => {
        const val = record.orderSatisfaction;

        let color = '#52c41a';
        let bg = '#f6ffed';

        if (val < 50) {
          color = '#f5222d';
          bg = '#fff1f0';
        } else if (val < 80) {
          color = '#faad14';
          bg = '#fffbe6';
        }

        return (
          <div
            style={{
              background: bg,
              color,
              padding: '6px 16px',
              borderRadius: 20,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            ● {val} %
          </div>
        );
      },
    },
    {
      title: 'Action',
      key: 'action',
      width: 80,
      align: 'center',
      render: () => <Button type="text" icon={<RightOutlined />} />,
    },
  ];

  const entityMap: Record<string, string> = {
    'south-africa': 'Unilever South Africa Pty Ltd',
    kenya: 'Unilever Kenya Limited',
    nigeria: 'Unilever Nigeria Plc',
    egypt: 'Unilever Egypt',
    all: 'All African Operations (Consolidated)',
  };

  const menu = (
    <Menu
      selectedKeys={[selectedEntity]}
      onClick={({ key }) => setSelectedEntity(key)}
      items={[
        { key: 'south-africa', label: 'Unilever South Africa Pty Ltd' },
        { key: 'kenya', label: 'Unilever Kenya Limited' },
        { key: 'nigeria', label: 'Unilever Nigeria Plc' },
        { key: 'egypt', label: 'Unilever Egypt' },
        { type: 'divider' },
        { key: 'all', label: 'All African Operations (Consolidated)' },
      ]}
    />
  );

  return (
    <div style={{ background: '#f4f6fb', minHeight: '100vh' }}>
      <div
        style={{
          background: '#ffffff',
          padding: '20px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #e8e8e8',
        }}
      >
        <div>
          <Dropdown overlay={menu} trigger={['click']} arrow>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 6,
                cursor: 'pointer',
              }}
            >
              <Text strong style={{ fontSize: 22 }}>
                {entityMap[selectedEntity]}
              </Text>
              <span style={{ fontSize: 16, color: '#8c8c8c' }}>▼</span>
            </div>
          </Dropdown>
          <Text
            style={{
              fontSize: 14,
              color: '#8c8c8c',
              display: 'block',
              marginTop: 4,
            }}
          >
            Stocks Analysis
          </Text>
        </div>

        <Space size={28}>
          <BellOutlined style={{ fontSize: 22 }} />
          <UserOutlined style={{ fontSize: 22 }} />
          <SettingOutlined style={{ fontSize: 22, color: '#f5222d' }} />
        </Space>
      </div>

      {/* CONTENT */}
      <div style={{ padding: '32px 40px' }}>
        {/* Title + Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 32,
          }}
        >
          <Text strong style={{ fontSize: 16 }}>
            {activeTab === 'raw'
              ? 'Raw material analysis as at 19 February 2026'
              : 'Finished products analysis as at 19 February 2026'}
          </Text>

          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            tabBarStyle={{ margin: 0 }}
            items={[
              { key: 'raw', label: 'Raw Materials' },
              { key: 'products', label: 'Products' },
            ]}
          />
        </div>

        <Row gutter={20} style={{ marginBottom: 32 }}>
          {[
            { value: '500', label: 'Total Items Tracked' },
            { value: '85%', label: 'Active Order Satisfaction' },
            { value: '50', label: 'Materials at Risk of Expiry' },
            { value: '14', label: 'Materials Running Out' },
            { value: '6', label: 'Dead Stock Items' },
          ].map((item, i) => (
            <Col key={i} flex="1">
              <Card
                bordered={false}
                style={{
                  height: 110,
                  borderRadius: 12,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  background: '#ffffff',
                }}
                bodyStyle={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  height: '100%',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    color:
                      item.label === 'Active Order Satisfaction'
                        ? '#f5222d'
                        : '#000000',
                  }}
                >
                  {item.value}
                </div>
                <div style={{ fontSize: 13, color: '#8c8c8c', marginTop: 4 }}>
                  {item.label}
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 20,
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <Space>
            <Button type="primary">Export</Button>
            <Button icon={<ExportOutlined />} onClick={handleExportExcel}>
              Excel
            </Button>
            <Button icon={<DownloadOutlined />} onClick={handleExportPDF}>
              PDF
            </Button>
          </Space>

          <Space wrap>
            <Select
              placeholder="Order Satisfaction"
              style={{ width: 200 }}
              allowClear
              onChange={(value) =>
                setSelectedSatisfaction(value as number | undefined)
              }
              options={[
                { value: 95, label: '≥ 95%' },
                { value: 80, label: '≥ 80%' },
                { value: 50, label: '≥ 50%' },
                { value: 0, label: '< 50%' },
              ]}
            />

            <Select
              placeholder="Product"
              style={{ width: 200 }}
              allowClear
              showSearch
              optionFilterProp="label"
              onChange={(value) =>
                setSelectedProduct(value as string | undefined)
              }
              options={activeData.map((item) => ({
                value: item.itemName,
                label: item.itemName,
              }))}
            />

            <Input
              placeholder="Search item code or name..."
              style={{ width: 220 }}
              suffix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Space>
        </div>

        {/* TABLE */}
        <Card bordered={false} style={{ borderRadius: 12 }}>
          <ProTable<DataItem>
            columns={columns}
            dataSource={filteredData}
            rowKey="key"
            search={false}
            pagination={{ pageSize: 5 }}
            options={false}
          />
        </Card>
      </div>
    </div>
  );
}
