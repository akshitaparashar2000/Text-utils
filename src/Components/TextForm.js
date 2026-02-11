
import React ,{useState} from 'react'

export default function TextForm(props) {
const handleUpClick =()=>{
    console.log("hansleUpClick was clicked "+ text);
    let newtext = text.toUpperCase();
    setText(newtext);
    props.showAlert("Converted to uppercase","success");
}
const handleLoClick =()=>{
  console.log("hansleUpClick was clicked "+ text);
  let newtext = text.toLowerCase();
  setText(newtext);
  props.showAlert("Converted to lowercase","success");
}

const handleOnChange=(event)=>{
    
    console.log("onchnage");
    setText(event.target.value)
    console.log(event.target.value);
}
const handleCopy = ()=>{
  let text = document.getElementById("emybox")
  
  text.select();
  document.execCommand("copy");
  document.getSelection().removeAllRanges();
}
    const [text, setText] = useState("Enter the text here");
    // text= "New text"// wrong way to change the state
// setText("New text") // correct way to change the state

  return (
    <>
    <div className='container' style={{color:props.mode==="dark"?"white":"black"}}>
        <h1>{props.heading}</h1>
<div className="mb-3">
  <textarea className="form-control" value = {text} onChange={handleOnChange} style={{backgroundColor:props.mode==="dark"?"grey":"white",color:props.mode==="dark"?"white":"black"}}id="emybox" rows="8"></textarea>
</div>
<button className='btn btn-primary mx-1 my-1' disabled={text.length===0} onClick={handleUpClick}>Convert to uppercase</button>
<button className='btn btn-primary mx-1 my-1' disabled={text.length===0} onClick={handleLoClick}>Convert to lowercase</button>
<button className='btn btn-primary mx-1 my-1' disabled={text.length===0} onClick={handleCopy}>Copy text</button>
    </div>
    <div className='container my-3' style={{color:props.mode==="dark"?"white":"black"}}>
      <h2>your text summary</h2> 
      <p>{text.split(/\s+/).filter((element)=>{return element.length!=0}).length}words and {text.length} characters</p>
              {/* console.log(element.length);    */}
      <p>{0.08 * text.split(" ").filter((element)=>{return element.length!==0}).length} minutes read </p>
      <h2>preview</h2>
      <p>{text.length>0?text:"Nothing to preview "}</p>
    </div>
    </>
  )
}
