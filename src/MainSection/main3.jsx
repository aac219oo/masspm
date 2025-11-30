import { Table, Button, Pagination, Input, Form } from 'antd';
import { EditOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons';
import './main.scss';
import React, { useState, useEffect } from 'react';
import Section3 from '../Section/section3';
const data = [
  {
    key: '1',
    name: '',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '-',
    type: '781572',
    stage: '許家瑜',
    date: '已上傳',
  },
  {
    key: '2',
    name: '',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '-',
    type: '781572',
    stage: '許家瑜',
    date: '已上傳',
  },
  {
    key: '3',
    name: '',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '-',
    type: '781572',
    stage: '許家瑜',
    date: '已上傳',
  },
  {
    key: '4',
    name: '',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '-',
    type: '781572',
    stage: '許家瑜',
    date: '已上傳',
  },
  {
    key: '5',
    name: '',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '-',
    type: '781572',
    stage: '許家瑜',
    date: '已上傳',
  },
  {
    key: '6',
    name: '',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '-',
    type: '781572',
    stage: '許家瑜',
    date: '已上傳',
  },
  {
    key: '7',
    name: '',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '-',
    type: '781572',
    stage: '許家瑜',
    date: '已上傳',
  },
  {
    key: '8',
    name: '',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '-',
    type: '781572',
    stage: '許家瑜',
    date: '已上傳',
  },
  {
    key: '9',
    name: '',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '-',
    type: '781572',
    stage: '許家瑜',
    date: '已上傳',
  },
  {
    key: '10',
    name: '',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '-',
    type: '781572',
    stage: '許家瑜',
    date: '已上傳',
  },
  {
    key: '11',
    name: '',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '-',
    type: '781572',
    stage: '許家瑜',
    date: '已上傳',
  },
  {
    key: '12',
    name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '',
  },
  {
    key: '13',
    name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '',
  },
  {
    key: '14',
    name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
    pm: 'HMD安裝流程_資訊中心.pdf',
    up: '',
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
      [dataIndex]: record[dataIndex],
    });
  };

  const save = async () => {
    try {
      const values = await form.validateFields();
      toggleEdit();
      handleSave({ ...record, ...values });
    } catch (errInfo) {
      console.log('Save failed:', errInfo);
    }
  };

  let childNode = children;

  if (editable) {
    childNode = editing ? (
      <Form.Item
        style={{
          margin: 0,
        }}
        name={dataIndex}
        rules={[
          {
            required: true,
            message: `${title} 必填.`,
          },
        ]}
      >
        <Input ref={inputRef} onPressEnter={save} onBlur={save} />
      </Form.Item>
    ) : (
      <div
        className="editable-cell-value-wrap"
        style={{
          paddingRight: 24,
        }}
        onClick={toggleEdit}
      >
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

const Main3 = () => {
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
      title: '檔案名稱',
      dataIndex: 'pm',
      key: 'pm',
      editable: true,
    },
    {
      title: '檔案描述',
      dataIndex: 'up',
      key: 'up',
      editable: true,
      width: 400,
    },
    {
      title: '檔案大小',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '上傳人員',
      dataIndex: 'stage',
      key: 'stage',
    },
    {
      title: '狀態',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: '管理',
      key: 'project',
      render: () => (
        <div className="btn-container">
          <div>上傳</div>
          <div>下載</div>
          <div>刪除</div>
        </div>
      ),
      width: 220,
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
      <Section3 />
      <Form form={form} component={false}>
        <div className="Main3">
          <div className="download-all">
            全部
            <br />
            下載
          </div>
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

export default Main3;
