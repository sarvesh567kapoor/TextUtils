import './App.css';
import React, { useState } from 'react';
// import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from "react-router-dom";

function App() {
  const title = 'TextUtils';
  const aboutus = 'About Us';
  const [mode, setMode] = React.useState('light');
  const [alert, setAlert] = useState(null);
  const [colourpciker, setColourpicker] = useState('#ffffff');

  const showColourpicker = (color) => {
    setColourpicker(color);
    document.body.style.backgroundColor = color;
  };

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#636566ff';
      document.title = "Text Utils - Dark Mode";
      showAlert("Dark mode has been enabled", "success");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      document.title = "Text Utils - Light Mode";
      showAlert("Light mode has been enabled", "success");
    }
  };

  return (
    <>
    {/* //about partial rendering react router
    //  /user---> component 1
    // /user/about---> component 2 
    // in second /user/about  both component 1 and component 2 render but we want only component 2 to render so we use react router but react might use partial rendering
    // <Router> */}
      <Navbar
        colourpciker={colourpciker}
        showColourpicker={showColourpicker}
        title={title}
        aboutus={aboutus}
        mode={mode}
        toggleMode={toggleMode}
      />

      <Alert alert={alert} />

      <div className="container my-3">
        {/* <Routes>
          <Route
            path="/about"
            element={<About mode={mode} />}
          /> */}
          {/* <Route
            path="/"
            element={ */}
              <TextForm
                showAlert={showAlert}
                mode={mode}
                heading="Enter the text to analyze"
              />
            {/* } */}
          {/* />
        </Routes> */}
      </div>
    {/* </Router> */}
    </>
  );
}

export default App;
