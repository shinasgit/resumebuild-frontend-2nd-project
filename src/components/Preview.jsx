import React from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { Divider, Link as MuiLink, Typography } from "@mui/material";
import { Link } from "react-router-dom";

import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Edit from './Edit';
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { SiFiles } from "react-icons/si";
import jsPdf from "jspdf"
import { BsLinkedin } from "react-icons/bs";


import html2canvas from "html2canvas";
import { addHistoryAPI } from '../services/allAPIs';

function Preview({ resumeData, setResumeData,resumeId,setResumeId }) {
  const { personalDetails, educationDetails, workExperience, skills, summary } = resumeData

  const handleDownload=async()=>{
    const input=document.getElementById("result")
    console.log(input);
    const canvas= await html2canvas(input,{scale:2})
    console.log(canvas);
    
    const imgUrl = canvas.toDataURL('image/png')
    console.log(imgUrl);

    
    const pdf= new jsPdf('p','mm','a4')
    const pdfWidth=pdf.internal.pageSize.getWidth()
    const pdfHeight=(canvas.height*pdfWidth)/canvas.width
    /* image to pdf */
    pdf.addImage(imgUrl,'PNG',0,0,pdfWidth,pdfHeight)
    pdf.save('resume.pdf')

    /* get date and time */
    const current=new Date()
    console.log(current);
    const formatedDateTime=`${current.toLocaleDateString()},${current.toLocaleTimeString()}`
    console.log(formatedDateTime);
    
    

    try {
      const response =await addHistoryAPI({...resumeData,formatedDateTime,imgUrl})
      console.log(response);
      setResumeId(response?.data?.id)
      console.log(resumeId);
      
      
      
    } catch (err) {
      console.log("error"+err);
      
    }


    
  }
  return (
    <div>
      <Box sx={{ display: "flex", justifyContent: "flex-end", marginTop: '15x', padding: '20px' }}>

        <Tooltip title="Download" placement="top-start">
          <Button onClick={handleDownload} className='fs-2 clr'><FaFileDownload /></Button>
        </Tooltip> 
         <Edit  resumeId={resumeId} resumeData={resumeData} setResumeData={setResumeData}/>

      <Tooltip title="History" placement="top-start">
  <Link to="/history">
    <Button className='fs-2 clr'><FaHistory /></Button>
  </Link>
</Tooltip>



      </Box> <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {


            width: 500,
            height: 700,
          },
        }}
      >



        <Paper id="result" elevation={3} style={{marginBottom:'40px'}}>
          <Box sx={{ textAlign: "center" }}> <br />
            <Typography variant='h4' >{personalDetails.fullName != "" ? personalDetails.fullName : "Full Name"}</Typography>

            <Typography variant='h6' color="primary"  >{personalDetails.jobTitle != "" ? personalDetails.jobTitle : "Job Title"}</Typography>
            <Typography variant='body' align='center' display={'flex'} justifyContent={'space-evenly'}>
              {personalDetails.phoneNumber != "" ? <span><FaPhoneAlt />{personalDetails.phoneNumber}</span> : <FaPhoneAlt />} |
              {personalDetails.email != "" ? <span>< MdEmail />{personalDetails.email}</span> : < MdEmail />} |
              {personalDetails.location != "" ? <span><FaLocationDot />{personalDetails.location}</span> : <FaLocationDot />} 
            </Typography>

            <Typography variant="body" align="center" display="flex" justifyContent="space-evenly"
            >
              {personalDetails.gitHub !== "" ? (
                <span>
                  <Link target="_blank" href={personalDetails.gitHub}><FaGithub /></Link>
                </span>
              ) : <span><FaGithub /></span>} |

              {personalDetails.linkedIn !== "" ? (
                <span>
                  <Link target="_blank" href={personalDetails.linkedIn}><BsLinkedin /></Link>
                </span>
              ) : <span><BsLinkedin /></span>} |

              {personalDetails.portfolio !== "" ? (
                <span>
                  <Link target="_blank" href={personalDetails.portfolio}><SiFiles /></Link>
                </span>
              ) : <span><SiFiles /></span>}
            </Typography>

          <Divider textAlign="center" sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ my: 2 }}>Summary</Typography>
            </Divider>


            <Typography textAlign="justify" variant="subtitle1" align="left" sx={{ px: 2 }}>
              {summary != "" ? summary : "Passionate Full Stack Developer with hands-on experience in building responsive web applications using React, Node.js, and MongoDB. Strong problem-solving skills and eager to learn new technologies."}
            </Typography>



            <Divider textAlign="center"  >
              <Typography variant="h6">Education</Typography>
            </Divider>
            <Typography variant='h6' style={{ fontWeight: "bold" }}>{educationDetails.course != "" ? educationDetails.course : "Course"}</Typography>
            <Typography variant="subtitle1">{educationDetails.college != "" ? educationDetails.college : "College Name"} | {educationDetails.university != "" ? educationDetails.university : "University Name"} | {educationDetails.passout != "" ? educationDetails.passout : "Passout"}</Typography><br />

            <Divider textAlign="center">
              <Typography variant="h6">Professional Experience</Typography>
            </Divider>
            <Typography style={{ fontWeight: "bold" }}>{workExperience.jobTitle}</Typography>
            <Typography variant="subtitle1">{workExperience.company != "" ? workExperience.company : "Company"} | {workExperience.location != "" ? workExperience.location : "Location"} | {workExperience.duration != "" ? workExperience.duration : "Duration"}</Typography>

         <Divider textAlign="center" sx={{ padding: "20px" }}>
              <Typography variant="h6">Skills</Typography>
            </Divider>
            <Box>
              <Stack
                spacing={2}
                direction="row"
                sx={{ gap: 1, marginLeft: "50px",display:'flex',justifyContent:'space-evenly',alignContent:'center', flexWrap:'wrap' }}        // optional, adds spacing between buttons
              >
  {skills.length>0?skills.map(item=>(
                  <Button variant="contained">{item}</Button>
                )):"Not yet added"}

                
                {/* <Button variant="contained">NODEJS</Button>
                <Button variant="contained">BOOTSTRAP</Button>
                <Button variant="contained">HTML</Button> */}

              </Stack>
            </Box>

           

       
          </Box>
        </Paper>

      </Box></div>
  )
}

export default Preview