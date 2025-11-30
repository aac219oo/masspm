import './TestingMachine.scss';
import React from 'react';
import { Select, Input, Button } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faArrowUp,faPen } from '@fortawesome/free-solid-svg-icons';
const handleChange = () => {
  console.log('hi');
};

function TestingMachine() {
  return (
    <div className="TestingMachine">
      <div className="x">x</div>
      <div className="title">測試機</div>
      <div className="section underline">
        <Select
          defaultValue=""
          onChange={handleChange}
          options={[
            { value: '1', label: '前臺' },
            { value: '2', label: '後臺' },
            { value: '3', label: '其他' },
          ]}
        />
        <Input placeholder="" />
        <div className="icon">
          <FontAwesomeIcon icon={faArrowUp} className="arrow" />
        </div>
      </div>
      <div className="section">
        <Select
          defaultValue="其他"
          onChange={handleChange}
          options={[
            { value: '1', label: '前臺' },
            { value: '2', label: '後臺' },
            { value: '3', label: '其他' },
          ]}
        />
        <div className="web-text">www.1234567.com</div>
        <div className="icon">
          <FontAwesomeIcon icon={faPen} className="arrow" />
        </div>
        <div className="icon-default">
          <FontAwesomeIcon icon={faXmark} />
        </div>
      </div>
      <div className="section">
        <Select
          defaultValue="前臺"
          onChange={handleChange}
          options={[
            { value: '1', label: '前臺' },
            { value: '2', label: '後臺' },
            { value: '3', label: '其他' },
          ]}
        />
        <div className="web-text">www.1234567.com</div>
        <div className="icon">
          <FontAwesomeIcon icon={faPen} className="arrow" />
        </div>
        <div className="icon-default">
          <FontAwesomeIcon icon={faXmark} />
        </div>
      </div>
    </div>
  );
}

export default TestingMachine;
