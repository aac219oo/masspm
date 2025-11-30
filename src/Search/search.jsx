import './search.scss';
import React from 'react';
import { Select, Input } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
const handleChange = () => {
  console.log('hi');
};

function Search() {
  return (
    <div className="search-btn-container">
      <div style={{ color: '#545454' }}>關鍵字</div>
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
  );
}

export default Search;
