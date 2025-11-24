import React from 'react'

const Page = ({params}:{params:{id:string}}) => {
    const {id} = params;
  return (
    <div>
        <h1 className='text-2xl text-gray-200  bg-green-900'>User Profile: {id}</h1>
    </div>
  )
}

export default Page;