import { createBrowserRouter } from 'react-router-dom';
import Main1 from './MainSection/main1.jsx';
import Main2 from './MainSection/main2.jsx';
import Main3 from './MainSection/main3.jsx';
import ErrorPage from './ErrorPage/error.jsx';
import PagIndex1 from './MainSection/pageIndex1API.jsx';
import PagIndex2 from './MainSection/pageIndex2API.jsx';
import PagIndex3 from './MainSection/pageIndex3.jsx';
import PagIndex4 from './MainSection/pageIndex4.jsx';
import AppMyEditor from './TableButton/Format/format.jsx';
import Board from './TableButton/MessageBoard/board.jsx';
const router = createBrowserRouter([
  {
    path: '/',
    element: <PagIndex1 />,
    errorElement: <ErrorPage />,
  },
  {
    path: '/pagProjectContent',
    element: <PagIndex2 />,
  },
  {
    path: '/main3',
    element: <PagIndex3 />,
  },
  {
    path: '/main4',
    element: <PagIndex4 />,
  },
  {
    path: '/pagProjectFile',
    element: <PagIndex3 />,
  },
]);

export default router;
