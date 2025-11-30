import React, { useMemo, useState } from 'react';
import { Button, Select, Popover, Input } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faArrowUp, faPen } from '@fortawesome/free-solid-svg-icons';
import './pop.scss';
import TMTable from './TestingMachineTable';

const text = <span>正式機</span>;

const handleChange = () => {
  console.log('hi');
};

const content = (
  /*<div className="pop-test">
    <div className="section underline">
      <Input placeholder="" className="input1" />
      <Input placeholder="" className="input2" />
      <div className="icon-container">
        <div className="icon">
          <FontAwesomeIcon icon={faArrowUp} className="arrow" />
        </div>
      </div>
    </div>
    <div className="section">
      <Input placeholder="" value={'後台'} className="input1" />
      <div className="web-text">www.1234567.com</div>
      <div className="icon-container">
        <div className="icon">
          <FontAwesomeIcon icon={faPen} className="arrow" />
        </div>
        <div className="icon-default">
          <FontAwesomeIcon icon={faXmark} />
        </div>
      </div>
    </div>
    <div className="section">
      <Input placeholder="" value={'前台'} className="input1" />
      <div className="web-text">www.1234567.com</div>
      <div className="icon-container">
        <div className="icon">
          <FontAwesomeIcon icon={faPen} className="arrow" />
        </div>
        <div className="icon-default">
          <FontAwesomeIcon icon={faXmark} />
        </div>
      </div>
    </div>
  </div>*/
  <TMTable />
);

const ProductionServerPop = () => {
  const [arrow, setArrow] = useState('Show');
  const mergedArrow = useMemo(() => {
    return true;
  }, [arrow]);

  return (
    <Popover
      placement="leftTop"
      title={text}
      content={content}
      arrow={mergedArrow}
      overlayStyle={{ width: 443 }}
      trigger="click"
    >
      <Button>正式機</Button>
    </Popover>
  );
};

export default ProductionServerPop;
