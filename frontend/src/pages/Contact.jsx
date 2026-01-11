import React from 'react'
import Header from "../components/Header"

const Contact = () => {
  return (
    <>
      <Header/>
      <div class="relative h-full w-full bg-slate-950"><div class="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#3e3e3e,transparent)]"></div>
      <div className="container flex justify-center items-center h-screen p-5 font-sans relative z-10">
      <h1 className='text-4xl text-white'>Contact Page</h1>
      </div></div>
    </>
  )
}

export default Contact
