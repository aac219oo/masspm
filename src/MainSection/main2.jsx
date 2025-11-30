import { Table, Button, Pagination, Flex } from 'antd';
import './main.scss';
import { Select, Input, Form } from 'antd';
const { TextArea } = Input;
import { Radio } from 'antd';
import { DatePicker, Space } from 'antd';
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faXmark,
  faArrowUpFromBracket,
  faArrowUp,
} from '@fortawesome/free-solid-svg-icons';
import UploadFile from '../UploadFile/UploadFile.jsx';
import moment from 'moment';
import Section2 from '../Section/section2.jsx';
const data = [
  {
    key: '1',
    name: '',
    pm: '服務團隊',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '2',
    name: '服務團隊',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '3',
    name: '服務團隊',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '4',
    name: '服務團隊',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '5',
    name: '服務團隊',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '6',
    name: '服務團隊',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '7',
    name: '服務團隊',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '8',
    name: '服務團隊',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '9',
    name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '10',
    name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '11',
    name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '12',
    name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '13',
    name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
  {
    key: '14',
    name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
    pm: '許家瑜 尹昌武',
    up: '鄭育龍',
    type: '2024-07-16',
    stage: '2024-07-16',
    date: '2024-08-01',
    project: '2024-07-16',
  },
];
const EditableCell = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  ...restProps
}) => {
  const [editing, setEditing] = useState(false);
  const inputRef = React.useRef(null);
  const form = Form.useFormInstance();

  useEffect(() => {
    if (editing) {
      inputRef.current.focus();
    }
  }, [editing]);

  const toggleEdit = () => {
    setEditing(!editing);
    form.setFieldsValue({
      [dataIndex]: record[dataIndex] ? moment(record[dataIndex]) : null,
    });
  };

  const save = async (date, dateString) => {
    try {
      const values = await form.validateFields();
      toggleEdit();
      handleSave({
        ...record,
        [dataIndex]: dateString || record[dataIndex],
      });
    } catch (errInfo) {
      console.log('Save failed:', errInfo);
    }
  };

  let childNode = children;

  if (editable) {
    childNode = editing ? (
      <Form.Item
        style={{ margin: 0 }}
        name={dataIndex}
        rules={[{ required: true, message: `${title} 必填.` }]}
      >
        <DatePicker
          ref={inputRef}
          onChange={(date) => save(date)}
          format="YYYY-MM-DD"
        />
      </Form.Item>
    ) : (
      <div
        className="editable-cell-value-wrap"
        style={{ paddingRight: 24 }}
        onClick={toggleEdit}
      >
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

const Main2 = () => {
  const [dataSource, setDataSource] = useState(data);
  const [form] = Form.useForm();
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleSave = (row) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.key === item.key);
    const item = newData[index];
    newData.splice(index, 1, { ...item, ...row });
    setDataSource(newData);
  };

  const handlePageChange = (page, pageSize) => {
    setCurrent(page);
    setPageSize(pageSize);
  };

  const paginationConfig = {
    current: current,
    pageSize: pageSize,
    total: data.length,
    onChange: handlePageChange,
    showQuickJumper: false,
  };

  const components = {
    body: {
      cell: EditableCell,
    },
  };

  const columns = [
    {
      title: '更新通知',
      key: 'name',
      render: () => <Radio></Radio>,
    },
    {
      title: '工作項目名稱',
      dataIndex: 'pm',
      key: 'pm',
    },
    {
      title: '負責人',
      dataIndex: 'up',
      key: 'up',
    },
    {
      title: '交辦日期',
      dataIndex: 'type',
      key: 'type',
      editable: true,
    },
    {
      title: '執行日',
      dataIndex: 'stage',
      key: 'stage',
      editable: true,
    },
    {
      title: '預估完成',
      dataIndex: 'date',
      key: 'date',
      editable: true,
    },
    {
      title: '實際完成',
      dataIndex: 'project',
      key: 'project',
      editable: true,
    },
    {
      title: '更新',
      key: 'action',
      render: () => (
        <Space direction="vertical">
          <DatePicker />
        </Space>
      ),
    },
    {
      title: '工作內容',
      key: 'action',
      render: () => (
        <div className="work-content">
          <div
            style={{
              color: '#6F6F6F',
              display: 'flex',
              justifyContent: 'space-between',
              width: 302,
            }}
          >
            2024/08/01 15:00 鄭育龍
            <span style={{ color: '#FF0000', fontSize: 12 }}>Edit</span>{' '}
          </div>
          <TextArea
            rows={2}
            value="圖片整理上傳到後台頁尾的文字顏色有問題 預估0719完成"
          />
          <div className="down">
            <Input placeholder="" />
            <div>
              <FontAwesomeIcon icon={faArrowUp} className="arrow" />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: '優先事項',
      key: 'remark',
      render: () => (
        <Select defaultValue="" className="level" optionLabelProp="label">
          <Select.Option value="1" label="高">
            <span style={{ color: 'red' }}>高</span>
          </Select.Option>
          <Select.Option value="2" label="中">
            <span style={{ color: 'orange' }}>中</span>
          </Select.Option>
          <Select.Option value="3" label="低">
            <span style={{ color: 'green' }}>低</span>
          </Select.Option>
        </Select>
      ),
    },
    {
      title: '狀態',
      render: () => (
        <Select defaultValue="" className="status" optionLabelProp="label">
          <Select.Option value="1" label="未完成">
            <span style={{ color: 'red' }}>未完成</span>
          </Select.Option>
          <Select.Option value="2" label="已逾期">
            <span style={{ color: 'orange' }}>已逾期</span>
          </Select.Option>
          <Select.Option value="3" label="已完成">
            <span style={{ color: 'green' }}>已完成</span>
          </Select.Option>
        </Select>
      ),
    },
    {
      title: '管理',
      render: () => (
        <div className="btn-container">
          <Button type="default">
            <FontAwesomeIcon icon={faArrowUpFromBracket} />
          </Button>
          <Button type="default">
            <FontAwesomeIcon icon={faXmark} />
          </Button>
        </div>
      ),
    },
  ].map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave,
      }),
    };
  });

  return (
    <div>
      <Section2 />
      <Form form={form} component={false}>
        <div className="Main2">
          <UploadFile />
          <div
            style={{
              marginBottom: 16,
              display: 'flex',
              marginLeft: 5,
              alignItems: 'flex-end',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                color: 'red',
                marginLeft: 10,
                fontWeight: 500,
              }}
            >
              發布交辦工作後，請於3日內給PM預估完成時間
            </div>
            <Pagination
              {...paginationConfig}
              showSizeChanger
              showQuickJumper
              className="ant-table-pagination ant-table-pagination-right"
            />
          </div>
          <Table
            components={components}
            rowClassName={() => 'editable-row'}
            bordered
            dataSource={dataSource}
            columns={columns}
            pagination={paginationConfig}
          />
        </div>
      </Form>
    </div>
  );
};

export default Main2;
