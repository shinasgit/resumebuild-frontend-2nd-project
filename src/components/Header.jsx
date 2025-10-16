import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { AiFillFileText } from 'react-icons/ai'
import Tooltip from '@mui/material/Tooltip';



function Header() {
  return (
    
       <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static"  sx={{ width: "100%" }}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <AiFillFileText/>
            resumeBuild
          </Typography>
          <Tooltip title="A Resume Builder App is an essential tool for job seekers looking to create polished and effective resumes. By combining ease of use with professional design options, these apps empower users to present their qualifications confidently and increase their chances of landing job interviews"> 
          <Button color="inherit">About US</Button>
           </Tooltip>

        </Toolbar>
      </AppBar>
    </Box> 
    
  )
}

export default Header