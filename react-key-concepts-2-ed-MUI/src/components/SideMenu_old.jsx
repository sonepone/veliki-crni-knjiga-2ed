
import { useState } from 'react';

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

function SideMenu_old() {

  const [openChapter, setOpenChapter] = useState(null);

  const handleChapterClick = (chapter) => {
    console.log('Trenutno openChapter >' + openChapter + "<");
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
          primaryTypographyProps={{
            fontWeight: 'bold'
          }}
        />
      </Toolbar>

      <Divider />

      <List>

        {/* Chapter 5 */}
        <ListItemButton
          onClick={() => handleChapterClick(5)}
        >
          <ListItemText primary="Chapter 5" />

          {openChapter === 5
            ? <ExpandLess />
            : <ExpandMore />
          }
        </ListItemButton>

        <Collapse
          in={openChapter === 5}
          timeout="auto"
          unmountOnExit
        >
          <List component="div" disablePadding>

            <ListItemButton
              component={NavLink}
              to="/chapter5/rendering-lists"
              sx={{ pl: 4 }}
            >
              <ListItemText primary="Rendering Lists" />
            </ListItemButton>

            <ListItemButton
              component={NavLink}
              to="/chapter5/conditional-content"
              sx={{ pl: 4 }}
            >
              <ListItemText primary="Conditional Content" />
            </ListItemButton>

          </List>
        </Collapse>

        {/* Chapter 6 */}
        <ListItemButton
          onClick={() => handleChapterClick(6)}
        >
          <ListItemText primary="Chapter 6" />

          {openChapter === 6
            ? <ExpandLess />
            : <ExpandMore />
          }
        </ListItemButton>

        <Collapse
          in={openChapter === 6}
          timeout="auto"
          unmountOnExit
        >
          <List component="div" disablePadding>
            <ListItemButton
              component={NavLink}
              to="/chapter6/example1"
              sx={{ pl: 4 }}
            >
              <ListItemText primary="Example 1" />
            </ListItemButton>
          </List>
        </Collapse>

      </List>
    </Drawer>
  );
}

export default SideMenu_old;
