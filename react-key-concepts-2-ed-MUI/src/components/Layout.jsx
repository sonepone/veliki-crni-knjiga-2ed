//      import {Outlet} from 'react-router-dom';
//      
//      function Layout() {
//         return (
//           <>
//            <p><h2>Ovo je layout</h2></p>
//            <div style={{border: 'solid 1px blue'}}>
//              <Outlet></Outlet>
//            </div>  
//           </>
//         )
//      }
//      
//      export default Layout;


import { Box, Toolbar } from '@mui/material';

import SideMenu from './SideMenu';
import { Outlet } from 'react-router-dom';

function Layout() {

  return (
    <Box sx={{ display: 'flex' }}>

      <SideMenu />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3
        }}
      >

        <Toolbar />

        <h2>Ovo je layout</h2>

        <Box
          sx={{
            border: '1px solid blue',
            p: 2
          }}
        >
          <Outlet />
        </Box>

      </Box>

    </Box>
  );
}

export default Layout;
