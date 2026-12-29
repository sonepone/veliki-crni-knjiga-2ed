
import {
  createBrowserRouter,
  RouterProvider
} from 'react-router-dom';

import Layout from './components/Layout';

import RenderingLists from './pages/Chapter5/RenderingLists';
import ConditionalContent from './pages/Chapter5/ConditionalContent';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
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
