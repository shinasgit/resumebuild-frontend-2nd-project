// import React, { useState } from "react";
// import Box from "@mui/material/Box";
// import Stepper from "@mui/material/Stepper";
// import Step from "@mui/material/Step";
// import StepLabel from "@mui/material/StepLabel";
// import Button from "@mui/material/Button";
// import Typography from "@mui/material/Typography";
// import TextField from "@mui/material/TextField";
// import Stack from "@mui/material/Stack";
// import {addResumeAPI} from '../services/allAPIs'
// import Swal from "sweetalert2";


// const steps = [
//   "Basic Information",
//   "Contact Details",
//   "Education details",
//   "Work Experience",
//   "Skills",
//   "Review & Submit",
// ];

// ;

// function Steps({resumeData , setResumeData , setIsFinished}) {
//   console.log(resumeData );
  
//   // console.log(props);
//   //props = {
//   // resumeData:{}
//   // setResumeData:[]}
//   // props => destructure resumeData
  

//   const { personalData ,educationDetails,workExperience , skills,  summary} = resumeData

//   //to hold data from input box
//   const [userSkills,setUserSkills]= useState("")
//   console.log(userSkills);

//   const suggestions = ['React','Angular', 'Node','Express','MongoDB']

//   const addSkill = (skill)=>{
//     console.log(skill);
//      if(resumeData.skills.includes(skill)){
//     alert("Skills already added")
//   }
//   else{
//     //new skils added to array
//     setResumeData(data=>({...data,skills:[...data.skills,skill]}))
//   }
//     // console.log(userSkills);
//   }

 
  

//   const [activeStep, setActiveStep] = React.useState(0);
//   const [skipped, setSkipped] = React.useState(new Set());

//   const isStepOptional = (step) => {
//     return step === 1;
//   };

//   const isStepSkipped = (step) => {
//     return skipped.has(step);
//   };

//   const handleNext = () => {
//     let newSkipped = skipped;
//     if (isStepSkipped(activeStep)) {
//       newSkipped = new Set(newSkipped.values());
//       newSkipped.delete(activeStep);
//     }

//     setActiveStep((prevActiveStep) => prevActiveStep + 1);
//     setSkipped(newSkipped);
//   };

//   const handleBack = () => {
//     setActiveStep((prevActiveStep) => prevActiveStep - 1);
//   };

//   const handleSkip = () => {
//     if (!isStepOptional(activeStep)) {
//       // You probably want to guard against something like this,
//       // it should never occur unless someone's actively trying to break something.
//       throw new Error("You can't skip a step that isn't optional.");
//     }

//     setActiveStep((prevActiveStep) => prevActiveStep + 1);
//     setSkipped((prevSkipped) => {
//       const newSkipped = new Set(prevSkipped.values());
//       newSkipped.add(activeStep);
//       return newSkipped;
//     });
//   };

//   const handleReset = () => {
//     setActiveStep(0);
//   };

//   const renderStepCount = (step) => {
//   switch (step) {
//     case 0:
//       return (
//         <div>
//           <h3>Personal Details</h3>

//           <Box component="form" sx={{ "& > :not(style)": { m: 1, width: "60ch" } }} noValidate autoComplete="off">
//             <TextField onChange={e=>setResumeData({...resumeData,personalData:{...resumeData.personalData,fullName:e.target.value}})} id="standard-basic" label="Full Name" variant="standard"/>
//             <br />
//             <TextField onChange={e=>setResumeData({...resumeData,personalData:{...resumeData.personalData,jobTitle:e.target.value}})} id="standard-basic" label="Job Title" variant="standard"/>
//             <br />
//             <TextField onChange={e=>setResumeData({...resumeData,personalData:{...resumeData.personalData,location:e.target.value}})} id="standard-basic" label="Location" variant="standard"/>
//           </Box>
//         </div>
//       );
//     case 1:
//       return (
//         <div>
//           <h3>Contact Details</h3>

//           <Box
//             component="form"
//             sx={{ "& > :not(style)": { m: 1, width: "40ch" } }}
//             noValidate
//             autoComplete="off"
//           >
//             <TextField id="standard-basic" label="Email" variant="standard"  onChange={e=>setResumeData({...resumeData,personalData:{...resumeData.personalData,email:e.target.value}})}/>
//             <br />
//             <TextField  onChange={e=>setResumeData({...resumeData,personalData:{...resumeData.personalData,phoneNumber:e.target.value}})}
//               id="standard-basic"
//               label="Phone Number"
//               variant="standard"
//             />
//             <br />
//             <TextField onChange={e=>setResumeData({...resumeData,personalData:{...resumeData.personalData,github:e.target.value}})}
//               id="standard-basic"
//               label="Github Profile Link"
//               variant="standard"
//             />
//             <br />
//             <TextField onChange={e=>setResumeData({...resumeData,personalData:{...resumeData.personalData,linkedIn:e.target.value}})}
//               id="standard-basic"
//               label="Linkedin Profile Link"
//               variant="standard"
//             />
//             <br />
//             <TextField onChange={e=>setResumeData({...resumeData,personalData:{...resumeData.personalData,portfolio:e.target.value}})}
//               id="standard-basic"
//               label="Portfolio Link"
//               variant="standard"
//             />
//           </Box>
//         </div>
//       );
//     case 2:
//       return (
//         <div>
//           <h3>Education details</h3>

//           <Box
//             component="form"
//             sx={{ "& > :not(style)": { m: 1, width: "40ch" } }}
//             noValidate
//             autoComplete="off"
//           >
//             <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,course:e.target.value}})}
//               id="standard-basic"
//               label="Course Name"
//               variant="standard"
//             />
//             <br />
//             <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,college:e.target.value}})}
//               id="standard-basic"
//               label="College Name"
//               variant="standard"
//             />
//             <br />
//             <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,university:e.target.value}})}
//               id="standard-basic"
//               label="University"
//               variant="standard"
//             />
//             <br />
//             <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,passout:e.target.value}})}
//               id="standard-basic"
//               label="Year of Passout"
//               variant="standard"
//             />
//           </Box>
//         </div>
//       );
//     case 3:
//       return (
//         <div>
//           <h3>Professional Details</h3>

//           <Box
//             component="form"
//             sx={{ "& > :not(style)": { m: 1, width: "40ch" } }}
//             noValidate
//             autoComplete="off"
//           >
//             <TextField onChange={e=>setResumeData({...resumeData,workExperience:{...resumeData.workExperience,jobTitle:e.target.value}})}
//               id="standard-basic"
//               label="Job or Internship"
//               variant="standard"
//             />
//             <br />
//             <TextField onChange={e=>setResumeData({...resumeData,workExperience:{...resumeData.workExperience,company:e.target.value}})}
//               id="standard-basic"
//               label="Company Name"
//               variant="standard"
//             />
//             <br />
//             <TextField onChange={e=>setResumeData({...resumeData,workExperience:{...resumeData.workExperience,location:e.target.value}})}
//               id="standard-basic"
//               label="Location"
//               variant="standard"
//             />
//             <br />
//             <TextField onChange={e=>setResumeData({...resumeData,workExperience:{...resumeData.workExperience,duration:e.target.value}})}
//               id="standard-basic"
//               label="Duration"
//               variant="standard"
//             />
//           </Box>
//         </div>
//       );
//     case 4:
//       return (
//         <div className="">
//           <h3 className='text-center'>Skills</h3>
//             <Box
//       component="form"
//       sx={{ '& > :not(style)': { m: 1, width: '40ch' ,display:'flex'} }}
//       noValidate
//       autoComplete="off"
     
//     >
//       <TextField onChange={e=>setUserSkills(e.target.value)}
//        id="standard-basic" label="Add Skill" variant="standard" /> <br />


//       <Stack spacing={'2'} direction={'column'}> 
//         <Button onClick={()=>addSkill(userSkills)} variant="text">ADD</Button>
//         </Stack>
//          </Box>
      

      
//           <Box sx={{ '& > :not(style)': { m: 1, width: '40ch' } }}>
//               <h3>Suggestions:</h3>

//              <Stack spacing={2} direction="row" flexWrap={'wrap'} display={'flex'} justifyContent={'space-around'} width={'200px'}>

//               {
//                 suggestions.length>0?
//                  suggestions.map((item,index)=>(
//                    <Button onClick={()=>addSkill(item)} key={index} variant="outlined"> {item}</Button>
//                  ))
//                  :"Empty array"
//               }

//         </Stack>


//           <Stack>
//             <Typography variant="h5">
//               Added Skills : 
//               {
//                 skills.length>0?
//                 skills.map((item,index)=>(
//                   <Button variant="outlined" key={index} > {item}</Button>
//                 ))
//                 :"empty"
//               }
//             </Typography>
//           </Stack>



//           </Box>
       
   
//       </div>

//       );
//     case 5:
//       return (
//         <div>
//           <h3>Professional Summary</h3>

//           <Box
//             component="form"
//             sx={{ "& > :not(style)": { m: 1, width: "40ch" } }}
//             noValidate
//             autoComplete="off"
//           >
//             <TextField  onChange={e=>setResumeData({...resumeData,summary:e.target.value})}
//               id="standard-basic"
//               label="Write a short summary of yourself"
//               variant="standard"
//             />
//           </Box>
//         </div>
//       );
//   }
// }

//   // const handleAddResume = async()=>{
//   //   alert("Added")
//   // }

//   const handleAddResume = async()=>{
//     try{
//       const response = await addResumeAPI(resumeData)
//       console.log(response);
//       Swal.fire({
//       title: "Success!",
//       icon: "success",
//       draggable: true});
//       setIsFinished(true)
//     }
//     catch(err){
//       console.log("ERROR"+err);
//       Swal.fire({
//       icon: "error",
//       title: "Oops...",
//       text: "Something went wrong!",
// });
      
//     }
//   }


//   return (
//     <>
//       <Box sx={{ width: "100%" }}>
//         <Stepper activeStep={activeStep}>
//           {steps.map((label, index) => {
//             const stepProps = {};
//             const labelProps = {};
//             if (isStepOptional(index)) {
//               labelProps.optional = (
//                 <Typography variant="caption">Optional</Typography>
//               );
//             }
//             if (isStepSkipped(index)) {
//               stepProps.completed = false;
//             }
//             return (
//               <Step key={label} {...stepProps}>
//                 <StepLabel {...labelProps}>{label}</StepLabel>
//               </Step>
//             );
//           })}
//         </Stepper>
//         {activeStep === steps.length ? (
//           <React.Fragment>
//             <Typography sx={{ mt: 2, mb: 1 }}>
//               All steps completed - you&apos;re finished
//             </Typography>
//             <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
//               <Box sx={{ flex: "1 1 auto" }} />
//               <Button onClick={handleReset}>Reset</Button>
//             </Box>
//           </React.Fragment>
//         ) : (
//           <React.Fragment>
//             <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
//             <Box>{renderStepCount(activeStep)}</Box>
//             <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
//               <Button color="inherit" disabled={activeStep === 0} onClick={handleBack} sx={{ mr: 1 }}>
//                 Back
//               </Button>
//               <Box sx={{ flex: "1 1 auto" }}/>
//               {isStepOptional(activeStep) && (
//                 <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
//                   Skip
//                 </Button>
//               )}
              

//               {activeStep === steps.length - 1 ?
//               <Button
//                   onClick={handleAddResume}>Finish</Button>
//               :
//               <Button onClick={handleNext}>Next</Button>
//               }
              
//             </Box>
//           </React.Fragment>
//         )}
//       </Box>
//     </>
//   );
// }

// export default Steps;







import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { addResumeAPI } from '../services/allAPIs';
import Swal from 'sweetalert2'

const steps = ['Basic Information', 'Contact Details', 'Eductaion Details', 'Work Experience', 'Skills', 'Review & Submit'];

function Steps({ resumeData, setResumeData,setIsFinished }) {
  console.log(resumeData);

  // Corrected destructuring
  const { personalDetails, educationDetails, workExperience, skills, summary } = resumeData;

  const [userSkills, setUserSkills] = useState("")
  const suggestions = ['React', 'Angular', 'Node', 'Express', 'MongoDB']

  const handleAddResume = async () => {
    try {
      const response = await addResumeAPI(resumeData)
      console.log(response);
         Swal.fire({
      title: "Good job!",
      text: "Your resume has been added !",
      icon: "success"
    });
    setIsFinished(true);

    } catch (err) {
      console.log("ERROR" + err);

    }
  }

  const addSkill = (skill) => {
    if (resumeData.skills.includes(skill)) {
      alert("skill is already added");
    } else {
      setResumeData(data => ({ ...data, skills: [...data.skills, skill] }));
    }
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <div>
            <h2>Personal Details</h2>
            <Box
              component="form"
              sx={{ '& > :not(style)': { m: 1 }, display: 'flex', flexDirection: 'column' }}
              noValidate
              autoComplete="off"
            >
              <div className='d-flex row px-3'>
                <TextField
                  onChange={e => setResumeData({ ...resumeData, personalDetails: { ...personalDetails, fullName: e.target.value } })}
                  id="full-name"
                  label="Full Name"
                  variant="standard"
                />
                <TextField
                  onChange={e => setResumeData({ ...resumeData, personalDetails: { ...personalDetails, jobTitle: e.target.value } })}
                  id="job-title"
                  label="Job Title"
                  variant="standard"
                />
                <TextField
                  onChange={e => setResumeData({ ...resumeData, personalDetails: { ...personalDetails, location: e.target.value } })}
                  id="location"
                  label="Location"
                  variant="standard"
                />
              </div>
            </Box>
          </div>
        )
      case 1:
        return (
          <div>
            <h2>Contact Details</h2>
            <Box
              component="form"
              sx={{ '& > :not(style)': { m: 1 }, display: 'flex', flexDirection: 'column' }}
              noValidate
              autoComplete="off"
            >
              <TextField
                onChange={e => setResumeData({ ...resumeData, personalDetails: { ...personalDetails, email: e.target.value } })}
                id="email" label="Email" variant="standard" />
              <TextField
                onChange={e => setResumeData({ ...resumeData, personalDetails: { ...personalDetails, phoneNumber: e.target.value } })}
                id="phone" label="Phone Number" variant="standard" />
              <TextField
                onChange={e => setResumeData({ ...resumeData, personalDetails: { ...personalDetails, gitHub: e.target.value } })}
                id="github" label="Github Profile Link" variant="standard" />
              <TextField
                onChange={e => setResumeData({ ...resumeData, personalDetails: { ...personalDetails, linkedIn: e.target.value } })}
                id="linkedin" label="LinkedIn Profile Link" variant="standard" />
              <TextField
                onChange={e => setResumeData({ ...resumeData, personalDetails: { ...personalDetails, portfolio: e.target.value } })}
                id="portfolio" label="Portfolio Link" variant="standard" />
            </Box>
          </div>
        )
      case 2:
        return (
          <div>
            <h2>Educational Details</h2>
            <Box
              component="form"
              sx={{ '& > :not(style)': { m: 1 }, display: 'flex', flexDirection: 'column' }}
              noValidate
              autoComplete="off"
            >
              <TextField
                onChange={e => setResumeData({ ...resumeData, educationDetails: { ...educationDetails, course: e.target.value } })}
                id="course" label="Course Name" variant="standard" />
              <TextField
                onChange={e => setResumeData({ ...resumeData, educationDetails: { ...educationDetails, college: e.target.value } })}
                id="college" label="College Name" variant="standard" />
              <TextField
                onChange={e => setResumeData({ ...resumeData, educationDetails: { ...educationDetails, university: e.target.value } })}
                id="university" label="University" variant="standard" />
              <TextField
                onChange={e => setResumeData({ ...resumeData, educationDetails: { ...educationDetails, passout: e.target.value } })}
                id="year" label="Year Of Passout" variant="standard" />
            </Box>
          </div>
        )
      case 3:
        return (
          <div>
            <h2>Work Experience</h2>
            <Box
              component="form"
              sx={{ '& > :not(style)': { m: 1 }, display: 'flex', flexDirection: 'column' }}
              noValidate
              autoComplete="off"
            >
              <TextField
                onChange={e => setResumeData({ ...resumeData, workExperience: { ...workExperience, jobTitle: e.target.value } })}
                id="job" label="Job or Internship" variant="standard" />
              <TextField
                onChange={e => setResumeData({ ...resumeData, workExperience: { ...workExperience, company: e.target.value } })}
                id="company" label="Company Name" variant="standard" />
              <TextField
                onChange={e => setResumeData({ ...resumeData, workExperience: { ...workExperience, location: e.target.value } })}
                id="work-location" label="Location" variant="standard" />
              <TextField
                onChange={e => setResumeData({ ...resumeData, workExperience: { ...workExperience, duration: e.target.value } })}
                id="duration" label="Duration" variant="standard" />
            </Box>
          </div>
        )
      case 4:
        return (
          <div>
            <h2>Skills Details</h2>
            <Box
              component="form"
              sx={{ '& > :not(style)': { m: 1 }, display: 'flex', flexDirection: 'column' }}
              noValidate
              autoComplete="off"
            >
              <TextField onChange={e => setUserSkills(e.target.value)} id="add-skill" label="Add Skills" variant="standard" />
            </Box>
            <Button onClick={() => addSkill(userSkills)} variant="contained">ADD</Button>
            <div><h4>Suggestions:</h4></div>
            <Stack spacing={2} direction="row" flexWrap="wrap" sx={{ gap: 1 }}>
              {suggestions.map((item, index) => (
                <Button onClick={() => addSkill(item)} key={index} variant="outlined">{item}</Button>
              ))}
            </Stack>
            <div>
              <Typography variant="h6" gutterBottom>
                Added Skills:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, margin: 'auto' }}>
                {skills.length > 0
                  ? skills.map((item, index) => (
                    <Button className="mt-6" key={index} variant="outlined">
                      {item}
                    </Button>
                  ))
                  : 'Empty array'}
              </Box>
            </div>
          </div>
        )
      case 5:
        return (
          <>
            <h3 className="text-center">Professional Summary</h3>
            <TextField
              id="outlined-multiline-static"
              label="Professional Summary"
              multiline
              rows={6}
              defaultValue="Dynamic Full Stack Developer with over 2 years of experience in crafting scalable web applications. Expert in Angular, Node.js, and cloud integration, driving a 30% increase in application efficiency. Proven leader in agile environments, specializing in innovative UI/UX solutions and microservices architecture."
              onChange={(e) =>
                setResumeData({ ...resumeData, summary: e.target.value })
              }
              sx={{ m: 1, width: '60ch', marginLeft: '100px' }}
            />
          </>
        );
      default:
        return null
    }
  }



  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => step === 3;
  const isStepSkipped = (step) => skipped.has(step);

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }
    setActiveStep(prev => prev + 1);
    setSkipped(newSkipped);
  }

  const handleBack = () => setActiveStep(prev => prev - 1);

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) throw new Error("Can't skip non-optional step.");
    setActiveStep(prev => prev + 1);
    setSkipped(prev => {
      const newSkipped = new Set(prev.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  }

  const handleReset = () => setActiveStep(0);

  return (
    <div>
      <Box sx={{ width: '100%', padding: '30px' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) labelProps.optional = <Typography variant="caption">Optional</Typography>;
            if (isStepSkipped(index)) stepProps.completed = false;
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            )
          })}
        </Stepper>

        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>All steps completed - you&apos;re finished</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button color="inherit" disabled={activeStep === 0} onClick={handleBack} sx={{ mr: 1 }}>Back</Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {isStepOptional(activeStep) && <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>Skip</Button>}
              {activeStep === steps.length - 1 ? (
                <Button onClick={handleAddResume}>Finish</Button>
              ) : (
                <Button onClick={handleNext}>Next</Button>
              )}
            </Box>
            <Box>{renderStepContent(activeStep)}</Box>
          </React.Fragment>
        )}
      </Box>
    </div>
  )
}

export default Steps;