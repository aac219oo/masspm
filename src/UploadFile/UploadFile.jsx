import './UploadFile.scss';
import React from 'react';
import { Select, Input, Button } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

function UploadFile() {
  return (
    <div className="uploadfile">
      <div className="x">x</div>
      <div>檔案上傳</div>
      <div className="button">新增檔案</div>
      <div style={{ color: '#7A7A7ACC', fontSize: 8 }}>2024.08.02</div>
      <div style={{ color: '#00AEF2', fontSize: 12, fontWeight: 500,display:'flex',justifyContent:'space-between',alignItems:'center' }}>
        檔名:1234_pdf
        <div className="icon-default">
          <FontAwesomeIcon icon={faXmark} />
        </div>
      </div>
    </div>
  );
}

export default UploadFile;
