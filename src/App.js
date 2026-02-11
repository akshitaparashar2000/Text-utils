// import logo from './logo.svg';
import './App.css';
import About from './Components/About';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm';
import React ,{useState} from 'react';
import Alert from './Components/Alert';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  // Link
} from 'react-router-dom';

function App() {
  const[mode,setmode] = useState("light")
  
  const toggle = (cls)=>{
    removeBodyClasses()
    document.body.classList.add("bg-" +cls)
    if(mode==="dark"){
      setmode("light")
      document.body.style.backgroundColor="white";
      showAlert("Light mode has been enabled","success")
      document.title = "TextUtils - Light mode"
    }
    else{
      setmode("dark")
      document.body.style.backgroundColor ="#202A44";
      showAlert("Dark mode has been enabled","success")
      document.title = "TextUtils - Dark mode"
    } 
  }

  const[alert,setAlert]=useState(null);
  const showAlert = (message,type)=>{
setAlert({
  msg:message,
  type:type
})
setTimeout(()=>{
setAlert(null)
},2000)

  }
  const removeBodyClasses = ()=>{
    document.body.classList.remove('bg-primary')
    document.body.classList.remove('bg-danger')
    document.body.classList.remove('bg-success')
    document.body.classList.remove('bg-warning')
    document.body.classList.remove('bg-light')
    document.body.classList.remove('bg-dark')
  }
  return (
    <>
 {/* <Navbar title="Textutils" about="About Text"/>  */}
 {/* <Navbar/> */}
 {/* <Router> */}
 <Navbar title="Textutils"about="About Text" mode={mode} toggleMode = {toggle}/>
  <Alert alert={alert}/>
 <div className='container my-3'>
      <Routes>
           <Route exact path="/about" element={<About mode={mode}/>} />
            <Route exact path="/" element= {<TextForm showAlert={showAlert} heading="TextUtils - word counter , character counter" mode={mode}/>} /> 
      </Routes>
 </div>
 {/* </Router> */}
    </>
  );
}

export default App;
