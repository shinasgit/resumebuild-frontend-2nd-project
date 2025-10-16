import React from "react";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Button from '@mui/material/Button';
import { Link } from "react-router-dom";

function ResumeGeneratorPage() {
  return (
    <>
      <h3 className="text-center my-5">Create Job Resume in minutes </h3>
      <Stack className="mb-5"
        direction="row"
        spacing={4}
        sx={{
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        <Box className='col-4 box border shadow rounded py-5 rounded ms-5 text-center'>
          <h2>Add your Information</h2>
          <p>Add pre-written examples to each section</p>
          <p>Step 1</p>
        </Box>
        <Box className='col-4 box border shadow rounded py-5 rounded ms-5 text-center'>
          <h2>Dowload Your Resume</h2>
          <p>Dowload and start applying</p>
          <p>Step 2</p>

        </Box>

      </Stack>
      
      
      <div className="text-center mt-4 mb-5">
        
         <Link to={'/form'}>
         <Button sx={{backgroundColor:'#4527a0'}}  variant="contained">Let's Start</Button>
         </Link>
      </div>
      
      
      
    </>
  );
}

export default ResumeGeneratorPage;