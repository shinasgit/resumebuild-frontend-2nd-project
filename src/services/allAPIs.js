import commonAPI from './commonAPI';
import { serverURL } from "./serverURL";

// Add resume to the server(resumes) - POST - reqBody - Called by steps component
export const addResumeAPI = async (resumeData) => {
  return await commonAPI('POST', `${serverURL}/resumes`, resumeData);
};

// Add resume to the server(history) - POST - reqBody - Called by preview component
export const addHistoryAPI = async (resumeData) => {
  return await commonAPI('POST', `${serverURL}/history`, resumeData);
};


// get resume to the server(history) - GET -  Called by history  component
export const getHistoryAPI = async () => {
  return await commonAPI('GET', `${serverURL}/history`, {});
};

// get resume to the server(history) - DELETE -  Called by history  component
export const deleteHistoryAPI = async (id) => {
  return await commonAPI('DELETE', `${serverURL}/history/${id}`, {});
};


// get resume to the server(history) - GET -  Called by history  component
export const getResumeHistoryAPI = async (id) => {
  return await commonAPI('GET', `${serverURL}/history/${id}`, {});
};

//update resume
export const updateResumeAPI = async(id,editData)=>{
  return await commonAPI ('PUT',`${serverURL}/resumes/${id}`,editData)
}