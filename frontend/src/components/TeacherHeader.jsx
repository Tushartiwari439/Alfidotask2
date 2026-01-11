import React from 'react'
import "./TeacherHeader.css";
import { NavLink, useNavigate } from 'react-router-dom';
import { MdOutlineLogout } from "react-icons/md";
import { MdCoPresent } from "react-icons/md";

function TeacherHeader() {

  const navigate = useNavigate();

  return (
    <>
      <nav className="bg-gray-900 md:flex flex-col py-4 px-15 text-white items-center font-sans h-screen w-fit xl:w-[28vw] hidden relative left-0 top-0 gap-10">

        <h1 className="text-4xl tracking-tight my-4">TEACHER PANEL</h1>

        <ul className="flex gap-5 flex-col">

          <li>
            <NavLink to="/admin" className="text-xl font-bold text-white flex item-center justify-start hover:bg-gray-800 hover:scale-105 rounded-full px-4 py-2 transition-all duration-200 gap-2">
              <span className="flex self-center"><MdCoPresent /></span>
              <span>Attendance</span>
            </NavLink>
          </li>

          <li className="text-xl font-bold text-white flex item-center justify-start hover:bg-gray-800 hover:scale-105 rounded-full px-4 py-2 transition-all duration-200 gap-2" onClick={() => {
            localStorage.removeItem("userId");
            navigate("/login");
          }}>
            <span className="flex self-center"><MdOutlineLogout /></span>
            <span>Logout</span>
          </li>

        </ul>

      </nav>
    </>
  )
}

export default TeacherHeader