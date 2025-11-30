import './section.scss';
import React from 'react';
import { Select, Input } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
const handleChange = () => {
  console.log('hi');
};

const Section3 = ({ onAddRow }) => {
  return (
    <div className="Section">
      <div style={{ padding: '10px' }}>麥斯專案管理系統</div>
      <div className="btn-container dark-btn">
        <Link to="/">
          <div>返回</div>
        </Link>

        <div onClick={onAddRow}>新增檔案</div>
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

export default Section3;
