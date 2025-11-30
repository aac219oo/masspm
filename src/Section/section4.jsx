import './section.scss';
import React from 'react';
import { Link } from 'react-router-dom';
import { Select, Input } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
const handleChange = () => {
  console.log('hi');
};

const Section4 = () => {
  return (
    <div className="Section">
      <div style={{ padding: '10px' }}>麥斯專案管理系統</div>
      <div className="btn-container dark-btn">
        <div>
          <Link to="/">以專案顯示</Link>
        </div>

        <div>
          <a
            href="https://www.mass-tech.com.tw/sys/ProgramObjectList.aspx"
            target="_blank"
          >
            程式元件列表
          </a>
        </div>
      </div>
      <div className="btn-container">
        <div style={{ color: '#545454', marginRight: 12 }}>關鍵字</div>
        <Select
          defaultValue="全部搜尋"
          onChange={handleChange}
          options={[
            { value: '1', label: '全部搜尋' },
            { value: '2', label: '全部搜尋' },
            { value: '3', label: '全部搜尋' },
            { value: '4', label: '全部搜尋' },
          ]}
        />
        <Input placeholder="" />
        <div className="search">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </div>
      </div>
    </div>
  );
};

export default Section4;
