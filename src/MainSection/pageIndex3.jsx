//檔案上傳
import React, { useState, useEffect, useRef } from 'react';
import {
  Table,
  Form,
  Select,
  Button,
  Pagination,
  Input,
  Popconfirm,
} from 'antd';
import './main.scss';
import Section3 from '../Section/section3';
import data from '../assets/uploadFiles.json';
import Note from '../assets/FileNote.png';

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

  const renderInput = () => {
    if (dataIndex === 'project') {
      return (
        <Form.Item
          style={{ margin: 0 }}
          name={dataIndex}
          rules={[
            {
              required: true,
              message: `${title} 必填.`,
            },
          ]}
        >
          <Select ref={inputRef} onBlur={save} onChange={save}>
            <Select.Option value="工作項目1">工作項目1</Select.Option>
            <Select.Option value="工作項目2">工作項目2</Select.Option>
            <Select.Option value="工作項目3">工作項目3</Select.Option>
          </Select>
        </Form.Item>
      );
    }
    return (
      <Form.Item
        style={{ margin: 0 }}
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
    );
  };

  let childNode = children;

  if (editable) {
    childNode = editing ? (
      renderInput()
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

const PagIndex3 = () => {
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
  const handleDelete = (key) => {
    const newData = dataSource.filter((item) => item.key !== key);
    setDataSource(newData);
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
      dataIndex: 'fileName',
      key: 'fileName',
      editable: true,
      width: 450,
    },
    {
      title: '工作項目',
      dataIndex: 'project',
      key: 'project',
      editable: true,
      width: 400,
    },
    {
      title: '檔案描述',
      dataIndex: 'desc', //description
      key: 'desc',
      editable: true,
      width: 450,
    },
    {
      title: '檔案大小',
      dataIndex: 'size',
      key: 'size',
      width: 100,
    },
    {
      title: '上傳人',
      dataIndex: 'crew',
      key: 'crew',
      width: 100,
    },
    {
      title: '狀態',
      dataIndex: 'state',
      key: 'state',
      width: 100,
    },
    {
      title: '管理',
      key: 'manage',
      render: (text, record) => (
        <div className="btn-container">
          <div>上傳</div>
          <div>下載</div>
          <Popconfirm
            title="確定要刪除?"
            onConfirm={() => handleDelete(record.key)}
          >
            <div className="container">刪除</div>
          </Popconfirm>
        </div>
      ),
      width: 320,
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
  const handleAddRow = () => {
    const newKey = dataSource.length + 1;
    const newRow = {
      key: newKey.toString(),
      fileName: '-',
      project: '-',
      desc: '-',
      size: '0', // 默认文件大小
      crew: '-', // 默认上傳人
      state: '未上傳', // 默认状态
    };
    setDataSource([newRow, ...dataSource]); // 在表格顶部添加新行
  };


  return (
    <div>
      <img src={Note} alt="My Image" className="note" />
      <Section3 onAddRow={handleAddRow} />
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

export default PagIndex3;
