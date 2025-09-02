import React,{useState} from 'react'

export default function TextForm(props) {
const [text,setText] = useState("")

const handelChange = (e) =>{
  console.log("Click on handel change")
  setText(e.target.value)
}

const handelUpClick = () =>{
  console.log("Click on upper case")
  setText(text.toUpperCase())
  props.showAlert("Convert to uppercase!!","success");
}

const handelClear = () =>{
  setText("")
  props.showAlert("Text cleared!!","success");
}

const handelLoClick = () =>{
  console.log("Click To Lower Case")
  setText(text.toLowerCase())
  props.showAlert("Convert to lowercase!!","success");
}

const handelCapitalize = () =>{
    let newText = text
      .toLowerCase()
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    setText(newText)
    props.showAlert("Converted to Title Case!!","success");
  }


  const handelRemoveSpaces = () =>{
    let newText = text.replace(/\s+/g, ' ').trim();
    setText(newText)
    props.showAlert("Extra spaces removed!!","success");
  }

  return (
    <>
      <div className='container' style={{color: props.mode==='dark'?'white':'#042743'}}>
        <h2>{props.heading}</h2>
          <div className="mb-3">
          <textarea className="form-control" value={text} onChange={handelChange}  style={{backgroundColor: props.mode==='dark'?'#212529':'white',color: props.mode==='dark'?'white':'black'}} id="textbox" rows="9"></textarea>
          </div>
          <button className="btn btn-primary" onClick={handelUpClick}>Convert To Upper Case</button>
          <button className="btn btn-primary ms-2" onClick={handelLoClick}>Convert To Lower Case</button>
          <button className="btn btn-primary ms-2" onClick={handelCapitalize}>Capitalize Each Word</button>
          <button className="btn btn-primary ms-2" onClick={handelRemoveSpaces}>Remove Extra Spaces</button>
          <button className="btn btn-primary ms-2" onClick={handelClear}>Clear Text</button>

      </div>
      <div className="container mt-3" style={{color: props.mode==='dark'?'white':'#042743'}}>
        <h1>Text Summery</h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>

        <h2>Preview</h2>
        <p>{text.length>0?text:"Please Enter Text In Text Box"}</p>
      </div>
    </>
  )
}
