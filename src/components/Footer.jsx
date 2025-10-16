import React from "react";
import Stack from '@mui/material/Stack';
import Box from "@mui/material/Box";


function Footer() {
  return (
    <>
      <Box sx={{backgroundColor:'#4527a0' , padding:'30px', color:'white'}}>
        <Stack
          direction="column"
          spacing={3}
          sx={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h1>Contact US</h1>
        <h6>jonbaskar00@gmail.com</h6>
        <h6>9567832070</h6>
         <p>Design & build with 💖 using React</p>
        </Stack>
      </Box>
    </>
  );
}

  

export default Footer