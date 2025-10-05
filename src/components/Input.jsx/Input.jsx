import React,{useId,forwardRef} from 'react'
import { use } from 'react'

function Input({
    label,
    className='',
    type ='text',
    ...props
},
    ref
) {

    const id = useId()
  return (
    <div className='w-full' >
        {label 
            ? 
        <label htmlFor={id} className='block text-sm font-medium text-gray-700 mb-2'>{label}</label>
            :
        null
        }
        <input 
            type={type} 
            id={id}
            className={`w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-black focus:outline-none
            ${className} `}
            {...props}
            ref={ref} 
        />
    </div>
  )
}

export default forwardRef(Input)