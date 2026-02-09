import React, { useEffect } from 'react'

const Alert = ({alert}) => {
  return(
    <h2 className='ale text-center  '>{alert.msg}</h2>
  ) 
}

export default Alert
