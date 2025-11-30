//工作項目
import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Table,
  Form,
  Select,
  Button,
  Pagination,
  Checkbox,
  Input,
  DatePicker,
  Popconfirm,
} from 'antd';
import moment from 'moment';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faXmark,
  faArrowUpFromBracket,
  faArrowUp,
} from '@fortawesome/free-solid-svg-icons';
import Section2 from '../Section/section2.jsx';
import './main.scss';
import Attachment from '../TableButton/TestingMachine/attachment.jsx';
import AppMyEditor from '../TableButton/Format/format.jsx';
const { TextArea } = Input;
import initialData from '../assets/workItem.json';
const formattedData = initialData.map((item) => ({
  ...item,
  AssignedDate: item.AssignedDate ? moment(item.AssignedDate) : null,
  ExecutionDate: item.ExecutionDate ? moment(item.ExecutionDate) : null,
  ECDate: item.ECDate ? moment(item.ECDate) : null,
  ACDate: item.ACDate ? moment(item.ACDate) : null,
  UpdateDate: item.UpdateDate ? moment(item.UpdateDate) : null,
}));
import Note from '../assets/pagProjectContentNote.png';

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
    if (dataIndex === 'status' || dataIndex === 'priority') {
      const options =
        dataIndex === 'status'
          ? [
              { value: '已完成', label: '已完成', color: 'green' },
              { value: '未完成', label: '未完成', color: 'red' },
              { value: '已逾期', label: '已逾期', color: 'orange' },
            ]
          : [
              { value: '高', label: '高', color: 'red' },
              { value: '中', label: '中', color: 'orange' },
              { value: '低', label: '低', color: 'green' },
            ];

      return (
        <Form.Item
          style={{ margin: 0 }}
          name={dataIndex}
          rules={[{ required: true, message: `${title} 必填.` }]}
        >
          <Select ref={inputRef} onBlur={save} onChange={save}>
            {options.map((option) => (
              <Select.Option key={option.value} value={option.value}>
                <span style={{ color: option.color }}>{option.label}</span>
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
      );
    } else if (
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
    } else {
      return (
        <Form.Item
          style={{ margin: 0 }}
          name={dataIndex}
          rules={[{ required: true, message: `${title} 必填.` }]}
        >
          <Input ref={inputRef} onPressEnter={save} onBlur={save} />
        </Form.Item>
      );
    }
  };

  let childNode = children;

  if (editable) {
    childNode = editing ? (
      renderInput()
    ) : (
      <div
        style={{
          color:
            dataIndex === 'ECDate'
              ? 'red'
              : dataIndex === 'status' || dataIndex === 'priority'
              ? getColor(record[dataIndex])
              : 'inherit',
        }}
        onClick={toggleEdit}
      >
        {[
          'AssignedDate',
          'ExecutionDate',
          'ECDate',
          'ACDate',
          'UpdateDate',
        ].includes(dataIndex)
          ? record[dataIndex]
            ? record[dataIndex].format('YYYY-MM-DD')
            : '-'
          : record[dataIndex] !== undefined
          ? record[dataIndex]
          : '-'}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

const getColor = (value) => {
  switch (value) {
    case '高':
      return 'red';
    case '中':
      return 'orange';
    case '低':
      return 'green';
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

const PagIndex2 = () => {
  const [dataSource, setDataSource] = useState(formattedData);
  const [form] = Form.useForm();
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const id = queryParams.get('id');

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
      priority: '中',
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
      title: '更新通知',
      key: 'update',
      render: () => <Checkbox></Checkbox>,
      width: 50,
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
      width: 90,
    },
    {
      title: '交辦日期',
      dataIndex: 'AssignedDate',
      key: 'AssignedDate',
      editable: true,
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
        /*<div className="work-content">
          <div
            style={{
              color: '#6F6F6F',
              display: 'flex',
              justifyContent: 'space-between',
              width: 480,
            }}
          >
            2024/08/01 15:00 鄭育龍
            <span style={{ color: '#FF0000', fontSize: 12 }}>Edit</span>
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
        </div>*/
        <div className="editor-container">
          <AppMyEditor />
        </div>
      ),
      width: '25%',
    },
    {
      title: '優先',
      dataIndex: 'priority',
      key: 'priority',
      editable: true,
      width: 80,
      sorter: (a, b) => a.priority.localeCompare(b.priority, 'zh-Hant'),
    },
    {
      title: '狀態',
      dataIndex: 'status',
      key: 'status',
      editable: true,
      width: 90,
      filters: [
        { text: '已完成', value: '已完成' },
        { text: '未完成', value: '未完成' },
        { text: '已逾期', value: '已逾期' },
      ],
      onFilter: (value, record) => record.status.includes(value),
    },
    {
      title: '管理',
      width: 110,
      render: (_, record) => (
        <div className="manage-btn-container">
          <Attachment />
          <div className="x-btn">
            <Popconfirm
              title="確定要刪除?"
              onConfirm={() => handleDelete(record.key)}
            >
              <div className="container">
                <FontAwesomeIcon icon={faXmark} />
              </div>
            </Popconfirm>
          </div>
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
      <img src={Note} alt="My Image" className="note" />
      <Section2 onAddRow={handleAddRow} />
      <p>Project ID: {id}</p>
      <Form form={form} component={false}>
        <div className="Main2">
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

export default PagIndex2;
