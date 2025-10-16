import React, { useState } from 'react'
import Steps from './Steps'
import Preview from './Preview'
import { Box, Stack } from '@mui/material'

function Form() {
  const [resumeData, setResumeData] = useState({
    personalDetails: {
      fullName: "",
      jobTitle: "",
      location: ""
      , email: "",
      phoneNumber: ""
      , gitHub: ""
      , linkedIn: "",
      portfolio: ""
    },
    educationDetails: {
      course: "",
      college: "",
      university: "",
      passout: ""
    },

    workExperience: {
      jobTitle: "",
      company: "",
      location: "",
      duration: ""
    },
    skills: [],
    summary: ""
  })

  const [isFinished, setIsFinished] = useState(false)
  const [resumeId,setResumeId]=useState("")
  return (
    <div>


      {isFinished ? <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "space-around",
          alignItems: "center",
        }}
      ><Box>
<Preview resumeData={resumeData} setResumeData={setResumeData} resumeId={resumeId} setResumeId={setResumeId}/>
        </Box> </Stack> :
        <div><Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
          <Box><Steps resumeData={resumeData} setResumeData={setResumeData} setIsFinished={setIsFinished} /></Box>
          <Box>
<Preview resumeData={resumeData} setResumeData={setResumeData} resumeId={resumeId} setResumeId={setResumeId}/>
            </Box></Stack>
        </div>
      }



    </div>
  )
}

export default Form