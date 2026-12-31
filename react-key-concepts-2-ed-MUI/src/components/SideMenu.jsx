
import { useState, Fragment } from 'react';

import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  Toolbar,
  Divider
} from '@mui/material';

import {
  ExpandLess,
  ExpandMore
} from '@mui/icons-material';

import { NavLink } from 'react-router-dom';

const drawerWidth = 260;

function SideMenu() {

  const [openChapter, setOpenChapter] = useState(null);

const sideMenuItems = 
[
   {chapterId: 5, chapterTitle: "Chapter 5",
     children: [ { id: 0,   menuItemNavigTo: "/chapter5/book-practice-1"    , menuItemText : "Book Practice 1" },
                 { id: 0.1, menuItemNavigTo: "/chapter5/book-practice-2"    , menuItemText : "Book Practice 2" },
                 { id: 1,   menuItemNavigTo: "/chapter5/rendering-lists"    , menuItemText : "Rendering Lists" },
                 { id: 2,   menuItemNavigTo: "/chapter5/conditional-content", menuItemText : "Conditional Content" }
               ]
   }, 
   {chapterId: 6, chapterTitle: "Chapter 6",
     children: [ { id: 3, menuItemNavigTo: "/chapter6/example1"    , menuItemText : "Example 1" },
                 
               ]
   }
];



  const handleChapterClick = (chapter) => {
    setOpenChapter(
      openChapter === chapter ? null : chapter
    );
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box'
        }
      }}
    >
      <Toolbar>
        <ListItemText
          primary="React Learning"
          slotProps={{
            primary: { sx: {fontWeight: 'bold'}}
          }}
        />
      </Toolbar>

      <Divider />

      <List>

        {sideMenuItems.map( menuItem => {
             let jsx_element = <Fragment key={menuItem.chapterId}>
                {/* Chapter 5 */}
                <ListItemButton
                  onClick={() => handleChapterClick(menuItem.chapterId)}
                >
                  <ListItemText primary={menuItem.chapterTitle} />

                  {openChapter === menuItem.chapterId
                    ? <ExpandLess />
                    : <ExpandMore />
                  }
                </ListItemButton>

                <Collapse
                  in={openChapter === menuItem.chapterId}
                  timeout="auto"
                  unmountOnExit
                >
                  <List component="div" disablePadding>
                    {menuItem.children.map(  leafItem => {
                                     return <Fragment key={leafItem.id}>
                                        <ListItemButton
                                          component={NavLink}
                                          to={leafItem.menuItemNavigTo}
                                          sx={{ pl: 4 }}
                                        >
                                          <ListItemText primary={leafItem.menuItemText} />
                                        </ListItemButton>                                     
                                     
                                     </Fragment>;
                                           }    )}
                  </List>
                </Collapse>
             
             </Fragment>;
            
             return jsx_element;

        })}

      </List>
    </Drawer>
  );
}

export default SideMenu;
