//複製main1.jsx的
//專案管理首頁_以專案項目顯示
import { Table, Button, Pagination, Flex } from 'antd';
import './main.scss';
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faListCheck,
  faFolderOpen,
  faUserGear,
} from '@fortawesome/free-solid-svg-icons';

import Member from './Member/memberAPI.jsx';
import TestingServerPop from '../TableButton/TestingMachine/TestingServerPop.jsx';
import ProductionServerPop from '../TableButton/TestingMachine/ProductionServerPop.jsx';
import Section from '../Section/section.jsx';
import { Link } from 'react-router-dom';
import axios from 'axios';
const PagIndex1 = ({ toggleMain }) => {
  const columns = [
    {
      title: '專案名稱',
      dataIndex: 'name',
      key: 'name',
      width: '30%',
    },
    {
      title: 'PM',
      dataIndex: 'pm',
      key: 'pm',
    },
    {
      title: 'UP',
      dataIndex: 'up',
      key: 'up',
    },
    {
      title: '專案類型',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '專案階段',
      dataIndex: 'stage',
      key: 'stage',
    },
    {
      title: '結案日期',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: '工作',
      key: 'project',
      render: (text, record) => (
        <Button type="default">
          <Link to={`/pagProjectContent?id=${record.id}`}>
            <FontAwesomeIcon icon={faListCheck} className="icon" />
          </Link>
        </Button>
      ),
    },
    {
      title: '檔案',
      key: 'action',
      render: () => (
        <Link to="/pagProjectFile">
          <Button type="default" onClick={toggleMain}>
            <FontAwesomeIcon icon={faFolderOpen} className="icon" />
          </Button>
        </Link>
      ),
    },
    {
      title: '成員',
      key: 'action',
      render: (text, record) => (
        <Button type="default" onClick={openMember}>
          <FontAwesomeIcon icon={faUserGear} className="icon" />
        </Button>
      ),
    },
    {
      title: '備註',
      key: 'remark',
      width: 250,
      render: () => (
        <div className="btn-container">
          <TestingServerPop></TestingServerPop>
          <ProductionServerPop></ProductionServerPop>
          <Button type="default">GitHub</Button>
        </div>
      ),
    },
  ];
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [memberDisplay, setMemberDisplay] = useState('none');
  const [dataSource, setDataSource] = useState([]);
  const baseURL = 'http://localhost:3000/main';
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
  const openMember = () => {
    setMemberDisplay((prevDisplay) =>
      prevDisplay === 'none' ? 'block' : 'none'
    );
  };
  const handlePageChange = (page, pageSize) => {
    setCurrent(page);
    setPageSize(pageSize);
  };

  const paginationConfig = {
    current: current,
    pageSize: pageSize,
    total: dataSource.length,
    onChange: handlePageChange,
    showQuickJumper: false,
  };

  return (
    <div>
      <Section />
      <div className="Main1">
        <div style={{ display: memberDisplay }}>
          <Member openMember={openMember} />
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
          columns={columns}
          dataSource={dataSource}
          pagination={paginationConfig}
        />
      </div>
    </div>
  );
};

export default PagIndex1;
