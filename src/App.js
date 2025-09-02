import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/FormFill';
import { useState } from 'react';
import Alert from './components/Alert';

import {BrowserRouter,Routes,Route} from 'react-router-dom';
import About from './components/About';



function App() {
const [mode,setMode] = useState('light');
const[alert,setAlert] = useState(null);

const showAlert = (message,type) => {
  setAlert({
    msg: message,
    type: type
  })
  setTimeout(() => {
    setAlert(null);
  }, 1500);
}


const toggleMode = () =>{
  if(mode === 'light'){
    setMode('dark');
    document.body.style.backgroundColor = '#042743';
    showAlert("dark mode has been enable","success");
    document.title = 'Textutile - Dark mode';

    // setInterval(() => {
    //   document.title = 'Textutile is nice app';
    // }, 2000);

    // setInterval(() => {
    //   document.title = 'Install this Amazing app'
    // }, 1500);
  }
  else{
    setMode('light');
    document.body.style.backgroundColor = 'white';
    showAlert("light mode has been enable","success");
    document.title = 'Textutile - Light mode';
  }
}

  return (
    <>
       
      
      <div className="container mt-3">

        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Navbar title="Typing App" showAlert={showAlert} aboutText="About App" mode = {mode} toggleMode={toggleMode} />}>
              <Route index element={<TextForm showAlert={showAlert} heading='Enter Text' mode = {mode}/>}></Route>
              <Route path='/About'  element={<About showAlert={showAlert} />}></Route>
            </Route>
            
          </Routes>
        </BrowserRouter>
      </div>
      <div>
        <Alert alert={alert}/>
      </div>
    </>
  );
}

export default App;
