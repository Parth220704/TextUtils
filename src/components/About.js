import React from 'react'

function About(props) {

  // Styles for dark and light modes
  let myStyle = {
    color: props.mode === 'dark' ? 'white' : '#042743',
    backgroundColor: props.mode === 'dark' ? '#212529' : 'white',
    border: '1px solid',
    borderColor: props.mode === 'dark' ? 'white' : '#042743'
  }

  return (
    <>
      <div className="container mt-3" style={{color: props.mode==='dark'?'white':'#042743'}}>
        <h2 className="mb-3">About Us</h2>
        <div className="accordion" id="accordionExample">

          {/* Accordion Item 1 */}
          <div className="accordion-item" style={myStyle}>
            <h2 className="accordion-header">
              <button 
                className="accordion-button" 
                type="button" 
                data-bs-toggle="collapse" 
                data-bs-target="#collapseOne" 
                aria-expanded="true" 
                aria-controls="collapseOne"
                style={{ 
                  ...myStyle, 
                  boxShadow: 'none'   // remove Bootstrap shadow
                }}>
                About TextUtils
              </button>
            </h2>
            <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
              <div className="accordion-body" style={myStyle}>
                <strong>TextUtils</strong> is a simple yet powerful text utility app built with React. 
                It allows you to quickly transform your text by converting it to uppercase, lowercase, 
                capitalizing words, removing extra spaces, and more.  
                With an instant preview and summary feature, TextUtils helps you analyze and format your content easily.
              </div>
            </div>
          </div>

          {/* Accordion Item 2 */}
          <div className="accordion-item" style={myStyle}>
            <h2 className="accordion-header">
              <button 
                className="accordion-button collapsed" 
                type="button" 
                data-bs-toggle="collapse" 
                data-bs-target="#collapseTwo" 
                aria-expanded="false" 
                aria-controls="collapseTwo"
                style={{ 
                  ...myStyle, 
                  boxShadow: 'none' 
                }}>
                Key Features
              </button>
            </h2>
            <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
              <div className="accordion-body" style={myStyle}>
                TextUtils provides the following features:
                <ul>
                  <li>🔠 Convert text to <b>Uppercase</b> or <b>Lowercase</b></li>
                  <li>✨ Capitalize each word (Title Case)</li>
                  <li>➖ Remove extra spaces</li>
                  <li>🗑️ Clear text instantly</li>
                  <li>📊 Get word and character count</li>
                  <li>🌙 Light and Dark mode support</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Accordion Item 3 */}
          <div className="accordion-item" style={myStyle}>
            <h2 className="accordion-header">
              <button 
                className="accordion-button collapsed" 
                type="button" 
                data-bs-toggle="collapse" 
                data-bs-target="#collapseThree" 
                aria-expanded="false" 
                aria-controls="collapseThree"
                style={{ 
                  ...myStyle, 
                  boxShadow: 'none' 
                }}>
                Why Choose Us?
              </button>
            </h2>
            <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
              <div className="accordion-body" style={myStyle}>
                TextUtils is designed for students, developers, writers, and professionals 
                who need quick and reliable text formatting tools.  
                <br/><br/>
                ✅ Easy to use <br/>
                ✅ Works instantly in your browser <br/>
                ✅ No installation required <br/>
                ✅ Lightweight and responsive design <br/>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default About
