import React from 'react'

function CheckBox(props) {
const { label, id, ...rest  } = props;    
  return (
    <div>
        <input
                className="text-sm accent-primary"
                id={id}
                {...rest}
              />
                <label htmlFor={id} className="text-sm text-gray-01 ml-6">
                {label}
              </label>
    </div>
  )
}

export default CheckBox