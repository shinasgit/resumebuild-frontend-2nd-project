import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import LandingPage from './pages/LandingPage'
import PageNotFound from './pages/PageNotFound'
import ResumeGeneratorPage from './pages/ResumeGeneratorPage'
import History from './pages/History'
import {  Route, Routes } from 'react-router-dom'
import Form from "./components/Form"
import Preview from "./components/Preview"



function App() {

  return (
    <>
      <Header/>
      <Routes>
        <Route path="" element={<LandingPage/>} />
        <Route path="/history" element={<History/>} />
        <Route path="*" element={<PageNotFound/>} />
        <Route path="/resume" element={<ResumeGeneratorPage/>} />
        <Route path="/form" element={<Form/>} />
        <Route path="/preview" element={<Preview/>} />
        
        {/* <Route path="/edit" element={<Edit/>} />
        // <Route path="/form" element={<Form/>} />
        <Route path="/preview" element={<Preview/>} />
        <Route path="/steps" element={<Steps/>} /> */}


      </Routes>
      <Footer/>
    </>
  )
}

export default App
