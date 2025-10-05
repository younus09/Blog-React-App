import React from 'react'

function Button(
{   
    children,
    className='',
    type='button',
    ...props
}) {
  return (
    <button 
        className={`inline-block px-6 text-md text-black cursor-pointer  hover:font-semibold ${className}`}
        onClick={() => props.onClick()}
    >
        {children}
    </button>
  )
}

export default Button