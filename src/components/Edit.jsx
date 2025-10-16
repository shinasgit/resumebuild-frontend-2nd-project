import React, { useEffect, useState } from 'react'
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import { RiFileEditFill } from "react-icons/ri";
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { getResumeHistoryAPI, updateResumeAPI } from '../services/allAPIs';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4, maxHeight: '80vh',
  overflowY: 'auto'
};
function Edit({ resumeId, resumeData, setResumeData }) {
  console.log(resumeId, resumeData);
  const [resumeHistory, setResumeHistory] = useState({})
  const { personalDetails, educationDetails, workExperience, skills, summary } = resumeData
  const [userSkills, setUserSkills] = useState("")
  console.log(userSkills);
const suggestions = ["React", "HTML", "CSS", "JavaScript", "Node.js", "Python"];


  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const getAResume = async (resumeId) => {
    const response = await getResumeHistoryAPI(resumeId)
    console.log(response);
    setResumeHistory(response?.data)

  }

  const addSkill = (skill) => {
    if (resumeHistory?.skills.includes(skill)) {
      alert("skill is already added");
    } else {
      setResumeHistory(resumeHistory => ({ ...resumeHistory, skills: [...resumeHistory.skills, skill] }));
    }
  };

  //remove skill
  const removeSkill = (deleteSkill) => {
    // console.log('deleted skill is:',deleteSkill);
    setResumeHistory({...resumeHistory,skills:resumeHistory.skills.filter((item)=>item!= deleteSkill)})
  }

  const updateResume = async()=>{
    try {
      const result = await updateResumeAPI(resumeId,resumeHistory)
      console.log(result);
      setResumeData(result?.data)
      handleClose()
      
    } catch (error){
    console.log(error)
  }}

  useEffect(() => {
    getAResume(resumeId);
  }, [resumeId]);


  return (
    <div> <Tooltip title="View Edit" placement="top-start">
      <Button onClick={handleOpen} className='fs-2 clr'><RiFileEditFill /></Button>
    </Tooltip>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          {/* <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
          </Typography> */}

          <div>
            <h2>Personal Details</h2>
            <Box
              component="form"
              sx={{
                '& > :not(style)': { m: 1 },
                display: 'flex',
                flexDirection: 'column'
              }}
              noValidate
              autoComplete="off"
            >

              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, fullName: e.target.value } })}
                id="job-title" label="Job Title" variant="standard" value={resumeHistory?.personalDetails?.fullName || ""} />

              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, jobTitle: e.target.value } })} id="job-title" label="Job Title" variant="standard" value={resumeHistory?.personalDetails?.jobTitle || ""} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, location: e.target.value } })} id="location" label="Location" variant="standard" value={resumeHistory?.personalDetails?.location || ""} />
            </Box>

          </div>

          <div>
            <h2>Contact Details</h2>
            <Box
              component="form"
              sx={{
                '& > :not(style)': { m: 1 },
                display: 'flex',
                flexDirection: 'column'
              }}
              noValidate
              autoComplete="off"
            >
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, email: e.target.value } })} id="email" label="Email" variant="standard" value={resumeHistory?.personalDetails?.email || ""} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, phoneNumber: e.target.value } })} id="phoneNumber" label="Phone Number" variant="standard" value={resumeHistory?.personalDetails?.phoneNumber || ""} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, gitHub: e.target.value } })} id="gitHub" label="Github Profile Link" variant="standard" value={resumeHistory?.personalDetails?.gitHub || ""} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, linkedIn: e.target.value } })} id="linkedIn" label="LinkedIn Profile Link" variant="standard" value={resumeHistory?.personalDetails?.linkedIn || ""} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, portfolio: e.target.value } })} id="portfolio" label=" Portfolio Link" variant="standard" value={resumeHistory?.personalDetails?.portfolio || ""} />


            </Box>
          </div>

          <div>
            <h2>Educational Details</h2>
            <Box
              component="form"
              sx={{
                '& > :not(style)': { m: 1 },
                display: 'flex',
                flexDirection: 'column'
              }}
              noValidate
              autoComplete="off"
            >
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, course: e.target.value } })} id="course" label="Course Name" variant="standard" value={resumeHistory?.educationDetails?.course || ""} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, college: e.target.value } })} id="college" label="College Name" variant="standard" value={resumeHistory?.educationDetails?.college || ""} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, university: e.target.value } })} id="university" label="University" variant="standard" value={resumeHistory?.educationDetails?.university || ""} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, passout: e.target.value } })} id="passout" label="  Year Of Passout" variant="standard" value={resumeHistory?.educationDetails?.passout || ""} />

            </Box>
          </div>

          <div>
            <h2>Work Experience </h2>
            <Box
              component="form"
              sx={{
                '& > :not(style)': { m: 1 },
                display: 'flex',
                flexDirection: 'column'
              }}
              noValidate
              autoComplete="off"
            >
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, jobTitle: e.target.value } })} id="jobTitle" label="Job or Internship" variant="standard" value={resumeHistory?.workExperience?.jobTitle || ""} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, company: e.target.value } })} id="company" label="Company Name" variant="standard" value={resumeHistory?.workExperience?.company || ""} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, location: e.target.value } })} id="wlocation" label="Location" variant="standard" value={resumeHistory?.workExperience?.location || ""} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, duration: e.target.value } })} id="duration" label="Duration" variant="standard" value={resumeHistory?.workExperience?.duration || ""} />

            </Box>
          </div>
          <div>
            <h2>Skills Details</h2>

            <TextField onChange={e => setUserSkills(e.target.value)} id="add-skill" label="Add Skills" variant="standard" />
            <Button onClick={() => addSkill(userSkills)} variant="contained">ADD</Button>

            <Box>
              <Stack
                spacing={2}
                direction="row"
                flexWrap="wrap"        // allows wrapping
                sx={{ gap: 1 }}        // optional, adds spacing between buttons
              >
               <div><h4>Suggestions:</h4></div>
            <Stack spacing={2} direction="row" flexWrap="wrap" sx={{ gap: 1 }}>
              {suggestions.map((item, index) => (
                <Button onClick={() => addSkill(item)} key={index} variant="outlined">{item}</Button>
              ))}
            </Stack>
              </Stack>

            </Box>
            <Stack>
              <Typography variant="h6" gutterBottom>
                Added Skills:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, margin: 'auto' }}>
                {resumeHistory?.skills?.length>0?
                 resumeHistory?.skills?.map((item, index) => (
                    <Button className="mt-6" key={index} variant="outlined">
                      {item}
                      <Button onClick={()=>removeSkill(item)}>X</Button>
                    </Button>
                  ))
                  : 'Empty array'}
              </Box>
            </Stack>
          </div>
          <div>
            <h2>Professional Summary</h2>
            <Box
              component="form"
              sx={{
                '& > :not(style)': { m: 1 },
                display: 'flex',
                flexDirection: 'column'
              }}
              noValidate
              autoComplete="off"
            >
              <TextField
                onChange={e => setResumeHistory({ ...resumeHistory, summary: e.target.value })}
                id="summary"
                label="Add Summary"
                variant="standard"
                value={resumeHistory?.summary || ""}
              />
            </Box>
          </div>
          <div style={{ textAlign: 'center', marginTop: '5px' }}>
            <Button onClick={()=>updateResume()} variant="contained">UPDATE</Button>
          </div>

        </Box>
      </Modal></div>
  )
}


export default Edit