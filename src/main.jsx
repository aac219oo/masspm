import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import router from './router.jsx';
import Header from './Header/Header.jsx';
import Section from './Section/section.jsx';
import Section2 from './Section/section2.jsx';
import Section3 from './Section/section3.jsx';
import Main1 from './MainSection/main1.jsx';
import Main2 from './MainSection/main2.jsx';
import Main3 from './MainSection/main3.jsx';
import Notice from './Notice/notice.jsx';
import TestEdit from './MainSection/TestEdit.jsx';
import Pop from './TableButton/TestingMachine/TestingServerPop.jsx';
import '../node_modules/antd/dist/reset.css';
import './index.css';

const App = () => {
  const [currentView, setCurrentView] = useState('section1Main1');

  const toggleSection = () => {
    setCurrentView((prevView) =>
      prevView === 'section1Main1' ? 'section2Main2' : 'section1Main1'
    );
  };

  const toggleMain = () => {
    setCurrentView('section3Main3');
  };

  const toggleSection1Main1 = () => {
    setCurrentView('section1Main1');
  };

  return (
    <React.StrictMode>
      <Header />
      <RouterProvider router={router} />
    </React.StrictMode>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
