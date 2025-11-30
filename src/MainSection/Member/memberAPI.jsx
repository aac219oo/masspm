import './member.scss';
import React, { useState, useEffect } from 'react';
import { Table, Select, Form, Popconfirm, Flex } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
const { Option } = Select;
import axios from 'axios';

function Member({ openMember }) {
  const [dataSource, setDataSource] = useState([]);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [editingKey, setEditingKey] = useState('');
  const [form] = Form.useForm();
  const [newEmployeeName, setNewEmployeeName] = useState('');
  const baseURL = 'http://localhost:3000/members';
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await axios.get(baseURL);
        setDataSource(result.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (key) => {
    try {
      await axios.delete(`${baseURL}/${key}`);
      const newData = dataSource.filter((item) => item.key !== key);
      setDataSource(newData);
    } catch (error) {
      console.error('Error deleting data:', error);
    }
  };

  const handlePageChange = (page, pageSize) => {
    setCurrent(page);
    setPageSize(pageSize);
  };

  const handleAddMember = async () => {
    if (!newEmployeeName) {
      alert('請先選擇人員。');
      return;
    }
    if (editingKey !== '') {
      alert('請先完成當前編輯的欄位。');
      return;
    }
    const newMember = {
      id: dataSource.length + 1,
      key: dataSource.length + 1,
      name: newEmployeeName,
      mail: '-',
      github: '123',
      access: '-',
    };

    try {
      const response = await axios.post(baseURL, newMember);
      const addedMember = response.data;
      setDataSource([addedMember, ...dataSource]); // 将新成员添加到表格顶部
      setEditingKey(addedMember.key);
      setNewEmployeeName(''); // 清空选择框
    } catch (error) {
      console.error('Error adding data:', error);
    }
  };

  const columns = [
    {
      title: '員工編號 / 姓名',
      dataIndex: 'name',
      key: 'name',
      editable: true,
    },
    {
      title: '員工信箱',
      dataIndex: 'mail',
      key: 'mail',
    },
    {
      title: 'Github帳號',
      dataIndex: 'github',
      key: 'github',
    },
    {
      title: '權限',
      dataIndex: 'access',
      key: 'access',
    },
    {
      title: '刪除',
      dataIndex: 'stage',
      key: 'stage',
      render: (_, record) => (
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
      ),
    },
  ];

  return (
    <div className="member">
      <div className="center">
        <div className="close" onClick={openMember}>
          X
        </div>
        <div
          style={{
            fontSize: 26,
            fontWeight: 700,
            marginTop: 10,
            marginBottom: 15,
          }}
        >
          專案成員
        </div>
        <div className='select-area'>
          <Select
            value={newEmployeeName}
            onChange={(value) => setNewEmployeeName(value)}
          >
            <Option value="00116 許家瑜">00116 許家瑜</Option>
            <Option value="00117 王大明">00117 王大明</Option>
            <Option value="00118 李小華">00118 李小華</Option>
          </Select>
          <div
            className="button"
            onClick={handleAddMember}
          >
            新增成員
          </div>
        </div>

        <Form form={form} component={false}>
          <Table
            columns={columns}
            dataSource={dataSource}
            pagination={{
              current,
              pageSize,
              total: dataSource.length,
              onChange: handlePageChange,
            }}
          />
        </Form>
      </div>
    </div>
  );
}

export default Member;
