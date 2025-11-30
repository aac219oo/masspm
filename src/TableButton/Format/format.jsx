import React, {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
} from 'react';
import ReactQuill, { Quill } from 'react-quill';
import { Button, Modal, List } from 'antd';
import 'react-quill/dist/quill.snow.css';
import BlotFormatter from 'quill-blot-formatter';
import './format.scss';

// 引入 Quill 的 Blot 格式，生成 HTML 中的 <code> 標籤
const Inline = Quill.import('blots/inline');
class CodeBlot extends Inline {}
CodeBlot.blotName = 'code';
CodeBlot.tagName = 'code';
Quill.register(CodeBlot, true);

// 注册 BlotFormatter 插件
Quill.register('modules/blotFormatter', BlotFormatter);

const MyEditor = forwardRef((props, ref) => {
  const [editorHtml, setEditorHtml] = useState('');
  const quillRef = useRef(null);

  useImperativeHandle(ref, () => ({
    getEditor: () => {
      if (quillRef.current) {
        return quillRef.current.getEditor();
      }
      return null;
    },
    getHtml: () => editorHtml,
    clear: () => setEditorHtml(''),
    setHtml: (html) => setEditorHtml(html),
  }));

  const handleChange = (content) => {
    setEditorHtml(content);
  };

  const modules = {
    blotFormatter: {},
    toolbar: [
      [{ header: '1' }, { header: '2' }],
      [{ size: [] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ color: [] }, { background: [] }],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['blockquote'],
      [{ code: 'custom-code' }],
      ['link', 'image'],
      ['clean'],
    ],
  };

  const formats = [
    'header',
    'font',
    'size',
    'bold',
    'italic',
    'underline',
    'strike',
    'color',
    'background',
    'list',
    'bullet',
    'blockquote',
    'code',
    'link',
    'image',
  ];

  return (
    <ReactQuill
      ref={quillRef}
      value={editorHtml}
      onChange={handleChange}
      modules={modules}
      formats={formats}
    />
  );
});

MyEditor.displayName = 'MyEditor';

const AppMyEditor = () => {
  const editorRef = useRef(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [messages, setMessages] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const showModal = (index = null) => {
    setEditingIndex(index);

    if (index !== null && editorRef.current) {
      editorRef.current.setHtml(messages[index]);
    } else if (editorRef.current) {
      editorRef.current.clear();
    }

    setIsModalVisible(true);
  };

  const handleOk = () => {
    if (editorRef.current) {
      const newMessage = editorRef.current.getHtml();
      if (editingIndex !== null) {
        const updatedMessages = [...messages];
        updatedMessages[editingIndex] = newMessage;
        setMessages(updatedMessages);
      } else {
        setMessages([...messages, newMessage]);
      }
      editorRef.current.clear();
    }
    setIsModalVisible(false);
    setEditingIndex(null);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingIndex(null);
  };

  return (
    <div className="format">
      <div className="btn-container">
        <Button type="primary" onClick={() => showModal()}>
          新增留言
        </Button>
      </div>

      <Modal
        open={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        width={800}
      >
        <MyEditor ref={editorRef} />
      </Modal>
      <List
        bordered
        dataSource={messages}
        renderItem={(item, index) => (
          <List.Item>
            <div>
              <div dangerouslySetInnerHTML={{ __html: item }} />
            </div>
            <div className="edit-btn" onClick={() => showModal(index)}>
              Edit
            </div>
          </List.Item>
        )}
        style={{ marginTop: 10 }}
      />
    </div>
  );
};

export default AppMyEditor;
