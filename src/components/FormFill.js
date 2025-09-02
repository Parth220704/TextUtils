import React from 'react'

export default function TextForm(props) {
  return (
    <div>
      <h2>{props.heading}</h2>
        <div className="mb-3">
        <textarea className="form-control" id="textbox" rows="9"></textarea>
        </div>
        <button className="btn primary"></button>
    </div>
  )
}
