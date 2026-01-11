import React from 'react'
import Header from "../components/Header"

function FeatureCard({ title, description }) {
  return (
    <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-lg p-5 shadow-md hover:scale-105 transition-transform duration-300">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-black text-sm">{description}</p>
    </div>
  );
}

const About = () => {
  return (
    <>
      <Header />
      <div class="relative h-screen w-full bg-slate-950"><div class="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#3e3e3e,transparent)]"></div>
        {/* <div className="container flex justify-center items-center h-screen p-5 font-sans relative z-10">
      <h1 className='text-4xl text-white'>About Page</h1> */}

        <div className="min-h-screen text-white font-sans p-6 flex flex-col items-center justify-center relative z-10">
          <div className="max-w-3xl text-center space-y-6">
            <h1 className="text-5xl font-bold">About Our School Management System</h1>
            <p className="text-lg text-gray-200">
              Our platform is designed to simplify and enhance the way schools operate. From attendance tracking to grade management, we empower educators, students, and administrators with intuitive tools that save time and improve communication.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 text-black">
              <FeatureCard title="📚 Academic Management" description="Easily manage classes, subjects, exams, and results with streamlined workflows." />
              <FeatureCard title="👨‍🏫 Teacher Dashboard" description="Track attendance, upload grades, and communicate with students—all in one place." />
              <FeatureCard title="🎓 Student Portal" description="Students can view timetables, results, and receive updates in real-time." />
            </div>
            <p className="mt-10 text-sm text-gray-300">
              Built with care by passionate developers who believe in accessible, efficient education technology.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default About
