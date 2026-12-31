
import {
  createBrowserRouter,
  RouterProvider
} from 'react-router-dom';

import Layout from './components/Layout';

import RenderingLists from './pages/Chapter5/RenderingLists';
import ConditionalContent from './pages/Chapter5/ConditionalContent_new';
import Chapter5BookPractice1 from './pages/Chapter5/BookPractice1';
import Chapter5BookPractice2 from './pages/Chapter5/BookPractice2';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: 'chapter5/book-practice-1',
        element: <Chapter5BookPractice1/>
      },
      {
        path: 'chapter5/book-practice-2',
        element: <Chapter5BookPractice2/>
      },
      {
        path: 'chapter5/rendering-lists',
        element: <RenderingLists />
      },
      {
        path: 'chapter5/conditional-content',
        element: <ConditionalContent />
      }
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
