//工作項目
import React, { useState, useEffect, useRef } from 'react';
import {
  Table,
  Form,
  Select,
  Button,
  Pagination,
  Input,
  DatePicker,
} from 'antd';
import moment from 'moment';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import TestingServerPop from '../TableButton/TestingMachine/TestingServerPop.jsx';
import Section4 from '../Section/section4.jsx';
import AppMyEditor from '../TableButton/Format/format.jsx';
import './main.scss';
import ProductionServerPop from '../TableButton/TestingMachine/ProductionServerPop.jsx';
const { TextArea } = Input;

const initialData = [
  {
    key: '1',
    name: '新北大都會公袁樂活農園網_新北大都會公園樂活農園網',
    project: '服務團隊服務團隊服務團隊',
    incharge: '鄭育龍',
    AssignedDate: '2024-07-16',
    ExecutionDate: moment('2024-07-16'),
    ECDate: moment('2024-08-01'),
    ACDate: moment('2024-07-16'),
    UpdateDate: moment('2024-07-16'),
    status: '未完成',
  },
  {
    key: '2',
    name: '新北大都會公袁樂活農園網_新北大都會公園樂活農園網',
    project: '服務團隊',
    incharge: '鄭育龍',
    AssignedDate: '2024-07-16',
    ExecutionDate: moment('2024-07-16'),
    ECDate: moment('2024-08-01'),
    ACDate: moment('2024-07-16'),
    UpdateDate: moment('2024-07-16'),
    status: '未完成',
  },
  {
    key: '3',
    name: '新北大都會公袁樂活農園網_新北大都會公園樂活農園網',
    project: '服務團隊',
    incharge: '鄭育龍',
    AssignedDate: '2024-07-16',
    ExecutionDate: moment('2024-07-16'),
    ECDate: moment('2024-08-01'),
    ACDate: moment('2024-07-16'),
    UpdateDate: moment('2024-07-16'),
    status: '已完成',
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
  const inputRef = useRef(null);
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
      handleSave({
        ...record,
        ...values,
      });
    } catch (errInfo) {
      console.log('Save failed:', errInfo);
    }
  };

  const renderInput = () => {
    // 针对日期列的处理
    if (
      [
        'AssignedDate',
        'ExecutionDate',
        'ECDate',
        'ACDate',
        'UpdateDate',
      ].includes(dataIndex)
    ) {
      return (
        <Form.Item
          style={{ margin: 0 }}
          name={dataIndex}
          rules={[{ required: true, message: `${title} 必填.` }]}
        >
          <DatePicker
            ref={inputRef}
            onBlur={save}
            onChange={(date) => save({ [dataIndex]: date })}
            initialValue={record[dataIndex]}
            format="YYYY-MM-DD"
          />
        </Form.Item>
      );
    }
    // 针对其他输入框的处理
    return (
      <Form.Item
        style={{ margin: 0 }}
        name={dataIndex}
        rules={[{ required: true, message: `${title} 必填.` }]}
      >
        <Input ref={inputRef} onPressEnter={save} onBlur={save} />
      </Form.Item>
    );
  };


  let childNode = children;

  if (editable) {
    childNode = editing ? (
      renderInput()
    ) : (
      <div
        style={{
          color: dataIndex === 'ECDate' ? 'red' : 'inherit',
        }}
        onClick={toggleEdit}
      >
        {dataIndex === 'AssignedDate' ||
        dataIndex === 'ExecutionDate' ||
        dataIndex === 'ECDate' ||
        dataIndex === 'ACDate' ||
        dataIndex === 'UpdateDate'
          ? record[dataIndex]
            ? record[dataIndex].format('YYYY-MM-DD')
            : '-'
          : children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

const getColor = (value) => {
  switch (value) {
    case '已完成':
      return 'green';
    case '已逾期':
      return 'orange';
    case '未完成':
      return 'red';
    default:
      return 'black';
  }
};

const PagIndex4 = () => {
  const [dataSource, setDataSource] = useState(initialData);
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

  const handleAddRow = () => {
    const newKey = dataSource.length + 1;
    const newRow = {
      key: newKey.toString(),
      project: '服務團隊',
      incharge: '鄭育龍',
      AssignedDate: null,
      ExecutionDate: null,
      ECDate: null,
      ACDate: null,
      status: '未完成',
    };
    setDataSource([newRow, ...dataSource]); // 在开头插入新行
  };

  const handleDelete = (key) => {
    const newData = dataSource.filter((item) => item.key !== key);
    setDataSource(newData);
  };

  const paginationConfig = {
    current: current,
    pageSize: pageSize,
    total: dataSource.length,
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
      title: '專案名稱',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '工作項目名稱',
      dataIndex: 'project',
      key: 'project',
    },
    {
      title: '負責人',
      dataIndex: 'incharge',
      key: 'incharge',
      width: 60,
    },
    {
      title: '交辦日期',
      dataIndex: 'AssignedDate',
      key: 'AssignedDate',
      editable: false,
      sorter: (a, b) => a.AssignedDate - b.AssignedDate,
      width: 110,
    },
    {
      title: '執行日',
      dataIndex: 'ExecutionDate',
      key: 'ExecutionDate',
      editable: true,
      sorter: (a, b) => a.ExecutionDate - b.ExecutionDate,
      width: 110,
    },
    {
      title: '預估完成',
      dataIndex: 'ECDate', // Estimated Completion Date
      key: 'ECDate',
      editable: true,
      sorter: (a, b) => a.ECDate - b.ECDate,
      width: 110,
    },
    {
      title: '實際完成',
      dataIndex: 'ACDate', // Actual Completion Date
      key: 'ACDate',
      editable: true,
      sorter: (a, b) => a.ACDate - b.ACDate,
      width: 110,
    },
    {
      title: '更新',
      dataIndex: 'UpdateDate',
      key: 'UpdateDate',
      editable: true,
      sorter: (a, b) => a.UpdateDate - b.UpdateDate,
      width: 110,
    },
    {
      title: '工作內容',
      key: 'content',
      render: () => (
        <div className="editor-container">
          <AppMyEditor />
        </div>
      ),
      width: '25%',
    },
    {
      title: '狀態',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      filters: [
        { text: '已完成', value: '已完成' },
        { text: '未完成', value: '未完成' },
        { text: '已逾期', value: '已逾期' },
      ],
      onFilter: (value, record) => record.status.includes(value),
      render: (text) => <span style={{ color: getColor(text) }}>{text}</span>,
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
      <Section4 onAddRow={handleAddRow} />
      <Form form={form} component={false}>
        <div className="Main4">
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

export default PagIndex4;
