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
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Note from '../assets/pagProjectContentNote.png';
import dataSource from '../assets/workItem.json';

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
      [dataIndex]: record[dataIndex] || '', // 确保字段不为空
    });
  };

  const save = async () => {
    try {
      const values = await form.validateFields();
      toggleEdit();

      let formattedValue;
      if (
        [
          'AssignedDate',
          'ExecutionDate',
          'ECDate',
          'ACDate',
          'UpdateDate',
        ].includes(dataIndex)
      ) {
        //只對日期格式化
        formattedValue =
          values[dataIndex] && moment.isMoment(values[dataIndex])
            ? values[dataIndex].format('YYYY-MM-DD')
            : values[dataIndex];
      } else {
        formattedValue = values[dataIndex];
      }

      handleSave({
        ...record,
        ...values,
        [dataIndex]: values[dataIndex] ? values[dataIndex] : record[dataIndex], // 保留原始值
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
        {dataIndex === 'status' || dataIndex === 'priority' ? (
          <Select
            ref={inputRef}
            onBlur={save}
            onChange={save}
            style={{ width: '100%' }}
          >
            {dataIndex === 'status' ? (
              <>
                <Select.Option value="已完成">已完成</Select.Option>
                <Select.Option value="未完成">未完成</Select.Option>
                <Select.Option value="已逾期">已逾期</Select.Option>
                <Select.Option value="取消">取消</Select.Option>
              </>
            ) : (
              <>
                <Select.Option value="高">高</Select.Option>
                <Select.Option value="中">中</Select.Option>
                <Select.Option value="低">低</Select.Option>
              </>
            )}
          </Select>
        ) : (
          <DatePicker
            ref={inputRef}
            format="YYYY-MM-DD"
            onPressEnter={save}
            onBlur={save}
            onChange={(date) => save({ [dataIndex]: date })}
          />
        )}
      </Form.Item>
    ) : (
      <div
        onClick={toggleEdit}
        style={{
          color: dataIndex === 'ECDate' ? 'red' : getColor(record[dataIndex]),
        }}
      >
        {dataIndex === 'status' || dataIndex === 'priority'
          ? record[dataIndex]
          : record[dataIndex]
          ? moment(record[dataIndex]).format('YYYY-MM-DD')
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
  const [form] = Form.useForm();
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const location = useLocation();
  const [dataSource, setDataSource] = useState([]);
  const queryParams = new URLSearchParams(location.search);
  const id = queryParams.get('id');
  
  useEffect(() => {
    const fetchProjectContent = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/ProjectContent?id=${id}`
        );
        const projectData = response.data;
        console.log(projectData);
        if (projectData.length > 0) {
          const tasks = projectData[0].tasks; // 获取 tasks 数组
          setDataSource(tasks);
        }
      } catch (error) {
        console.error('Error fetching project content:', error);
      }
    };

    fetchProjectContent();
  }, [id]);
  
  const handleSave = async (row) => {
    try {
      // 先在前端更新数据
      const newData = [...dataSource];
      const index = newData.findIndex((item) => row.key === item.key);
      const item = newData[index];
      newData.splice(index, 1, { ...item, ...row });
      const updatedProject = {
        id: id,
        tasks: newData,
      };
      await axios.put(
        `http://localhost:3000/ProjectContent/${id}`,
        updatedProject
      );
      // 更新前端的 state
      setDataSource(newData);
    } catch (error) {
       alert('儲存失敗');
      console.error('Error saving data:', error);
    }
  };

  const handlePageChange = (page, pageSize) => {
    setCurrent(page);
    setPageSize(pageSize);
  };

  const handleAddRow = async () => {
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

    try {
      // 先将新行添加到前端的 state
      const newData = [newRow, ...dataSource];
      setDataSource(newData);
      const updatedProject = {
        id: id,
        tasks: newData,
      };
      await axios.put(
        `http://localhost:3000/ProjectContent/${id}`,
        updatedProject
      );
      alert('新增成功。');
    } catch (error) {
       alert('新增失敗');
      alert('Error adding new row:', error);
    }
  };


  const handleDelete = async (key) => {
    const newData = dataSource.filter((item) => item.key !== key);
    setDataSource(newData);
    try {
      const updatedProject = {
        id: id,
        tasks: newData,
      };
      await axios.put(
        `http://localhost:3000/ProjectContent/${id}`,
        updatedProject
      );
      alert('刪除成功');
    } catch (error) {
      alert('刪除失敗');
      console.error('Error deleting row:', error);
    }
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
        { text: '取消', value: '取消' },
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
