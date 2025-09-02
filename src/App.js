import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/FormFill';


function App() {
  return (
    <>
      <Navbar title="Typing App" aboutText="About App" />
      <div className="container mt-3">
        <TextForm heading="Enter Text"/>
      </div>
      
    </>
  );
}

export default App;
