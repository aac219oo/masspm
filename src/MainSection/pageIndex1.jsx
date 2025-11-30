//複製main1.jsx的
//專案管理首頁_以專案項目顯示
import { Table, Button, Pagination, Flex } from 'antd';
import './main.scss';
import React, { useState } from 'react';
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
import data from '../assets/data1.json';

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
      render: () => (
        <Button type="default">
          <Link to="/pagProjectContent">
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
  /*const data = [
    {
      key: '1',
      name: '新北大都會公園樂活農園網_新北大都會公園樂活農園網',
      pm: '許家瑜',
      up: '鄭育龍',
      type: '開發案',
      stage: '開發中',
      date: '2024-08-01',
    },
    {
      key: '2',
      name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
      pm: '許家瑜',
      up: '鄭育龍',
      type: '開發案',
      stage: '開發中',
      date: '2024-08-05',
    },
    {
      key: '3',
      name: '台北大眾捷運股份有限公司_物料系統軟體維護',
      pm: '許家瑜',
      up: '鄭育龍',
      type: '開發案',
      stage: '開發中',
      date: '2024-08-08',
    },
    {
      key: '4',
      name: '內政部國家公園署海洋國家公園管理處_行政資訊入口網擴充維護案(案號：112104)',
      pm: '許家瑜',
      up: '鄭育龍',
    },
    {
      key: '5',
      name: '凱旋旅行社股份有限公司_',
      pm: '許家瑜',
      up: '鄭育龍',
    },
    {
      key: '6',
      name: '麥斯科技有限公司_',
      pm: '許家瑜',
      up: '鄭育龍',
    },
    {
      key: '7',
      name: '麥斯科技有限公司_案件簽約前工作事項',
      pm: '許家瑜',
      up: '鄭育龍',
    },
    {
      key: '8',
      name: '新北市政府高灘地管理處_113年度新北大都會公園專網維護',
      pm: '許家瑜',
      up: '鄭育龍',
    },
    {
      key: '9',
      name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
      pm: '許家瑜',
      up: '鄭育龍',
    },
    {
      key: '10',
      name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
      pm: '許家瑜',
      up: '鄭育龍',
    },
    {
      key: '11',
      name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
      pm: '許家瑜',
      up: '鄭育龍',
    },
    {
      key: '12',
      name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
      pm: '許家瑜',
      up: '鄭育龍',
    },
    {
      key: '13',
      name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
      pm: '許家瑜',
      up: '鄭育龍',
    },
    {
      key: '14',
      name: '榮民總醫院_榮總_健康中心網站線上預約及二次開發',
      pm: '許家瑜',
      up: '鄭育龍',
    },
  ];*/
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [memberDisplay, setMemberDisplay] = useState('none');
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
    total: data.length,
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
          dataSource={data}
          pagination={paginationConfig}
        />
      </div>
    </div>
  );
};

export default PagIndex1;
