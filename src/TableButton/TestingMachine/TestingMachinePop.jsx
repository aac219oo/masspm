import React, { useMemo, useState } from 'react';
import { Button, Select, Popover, Input } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faArrowUp, faPen } from '@fortawesome/free-solid-svg-icons';
import './TestingMachine.scss';
const text = <span>測試機</span>;
const handleChange = () => {
  console.log('hi');
};
const content = (
  <div className="pop">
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
  </div>
);
const Pop = () => {
  const [arrow, setArrow] = useState('Show');
  const mergedArrow = useMemo(() => {
    return true;
  }, [arrow]);
  const [visible, setVisible] = useState(false);

  const handleVisibleChange = (newVisible) => {
    if (!newVisible && visible) {
      return;
    }
    setVisible(newVisible);
  };

  const handleButtonClick = () => {
    setVisible(!visible);
  };

  return (
    <Popover
      placement="leftTop"
      title={text}
      content={content}
      arrow={mergedArrow}
      overlayStyle={{ width: 443 }}
      trigger="click"
      open={visible}
      onOpenChange={handleVisibleChange}
    >
      <Button onClick={handleButtonClick}>測試機</Button>
    </Popover>
  );
};
export default Pop;
