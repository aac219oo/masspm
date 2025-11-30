import './member.scss';
import React, { useState } from 'react';
import { Table, Select, Form, Popconfirm } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import initialData from '../../assets/member.json';
const { Option } = Select;

function Member({ openMember }) {
  const [dataSource, setDataSource] = useState(initialData);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [editingKey, setEditingKey] = useState('');
  const [form] = Form.useForm();

  const handleDelete = (key) => {
    const newData = dataSource.filter((item) => item.key !== key);
    setDataSource(newData);
  };

  const handlePageChange = (page, pageSize) => {
    setCurrent(page);
    setPageSize(pageSize);
  };

  const handleAddMember = () => {
    if (editingKey !== '') {
      alert('請先完成當前編輯的欄位。');
      return;
    }
    const newKey = (dataSource.length + 1).toString();
    const newMember = {
      key: newKey,
      name: '',
      pm: '-',
      up: '',
      type: '-',
    };
    setDataSource([newMember, ...dataSource]);
    setEditingKey(newKey);
  };

  const columns = [
    {
      title: '員工編號 / 姓名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '員工信箱',
      dataIndex: 'pm',
      key: 'pm',
    },
    {
      title: 'Github帳號',
      dataIndex: 'up',
      key: 'up',
    },
    {
      title: '權限',
      dataIndex: 'type',
      key: 'type',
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

  const paginationConfig = {
    current: current,
    pageSize: pageSize,
    total: dataSource.length,
    onChange: handlePageChange,
    showQuickJumper: false,
  };

  return (
    <div className="member-container">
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
          <div
            className="button"
            onClick={handleAddMember}
            style={{ marginBottom: 15 }}
          >
            新增成員
          </div>
          <Form form={form} component={false}>
            <Table
              columns={columns}
              dataSource={dataSource}
              pagination={paginationConfig}
            />
          </Form>
        </div>
      </div>
    </div>
  );
}

export default Member;
