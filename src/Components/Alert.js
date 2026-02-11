import React from 'react'

export default function App(props) {
  const capitalize = (word)=>{
let txt = word.toLowerCase();
return txt.charAt(0).toUpperCase()+ txt.slice(1)
  }
  return (
    <div style={{height:'60px'}}>
    {props.alert && <div className={`alert alert-${props.alert.type} alert-dismissible fade show`} role="alert">
   <strong>{capitalize(props.alert.type)}</strong>:{props.alert.msg}
  </div>}
  </div>
  )
}
