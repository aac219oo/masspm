import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Select, Popover, Input } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowUpFromBracket,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import './pop.scss';

const text = <span>附件</span>;

const handleChange = () => {
  console.log('hi');
};

const content = (
  <div className="attatch">
    <div className="button">
      <Link to="/pagProjectFile">檔案</Link>
    </div>
    <div style={{ color: '#7A7A7ACC', fontSize: 8 }}>2024.08.02</div>
    <div
      style={{
        color: '#00AEF2',
        fontSize: 12,
        fontWeight: 500,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      檔名:1234_pdf
    </div>
  </div>
);

const Attachment = () => {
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
      <Button>
        <FontAwesomeIcon icon={faArrowUpFromBracket} />
      </Button>
    </Popover>
  );
};

export default Attachment;
