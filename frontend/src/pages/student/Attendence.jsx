import React from 'react'
import StudentHeader from '../../components/StudentHeader'
import { useState } from 'react'
import { useEffect } from 'react';

function Attendence() {
  const [attendence, setAttendence] = useState([]);
  useEffect(() => {
    async function getData() {
      const res = await fetch(`http://localhost:4400/student/attendence/${localStorage.getItem("userId")}`)
      const response = await res.json();
      console.log(response.data)
      setAttendence(response.data);
    }

    getData();
  }, [])
  function showAttendence(action) {
    if (action == "p") {
      return <span style={{ color: "rgba(42, 155, 7, 1)", fontSize: "20px", fontWeight: "bolder" }}>Present</span>
    }
    else if (action == "l") {
      return <span style={{ color: "purple", fontSize: "20px", fontWeight: "bolder" }}>Late</span>
    }
    else {
      return <span style={{ color: "red", fontSize: "20px", fontWeight: "bolder" }}>Absent</span>
    }
  }
  return (
    <>
      <div className="flex w-screen h-screen">

        <StudentHeader className="w-fit" />

        <div className="min-h-screen flex flex-col gap-10 items-center flex-1 bg-gray-200 overflow-auto">

          <div className="logo text-5xl font-sans tracking-tight font-light bg-white w-full p-3 flex justify-between border-b border-gray-300">SMART ED</div>

          <h1 className="text-5xl font-sans tracking-tight font-thin">ATTENDANCE</h1>

          {/* <table style={{ border: "5px solid black", width: "80%", borderCollapse: "collapse" }}>
            <tbody>
              <tr style={{ fontSize: "25px", backgroundColor: 'blue', height: "40px", color: "white" }}>
                <th>Date</th>
                <th>Subject</th>
                <th>Teacher</th>
                <th>Action</th>
              </tr>
              {attendence.map((el, ix) => {
                return <tr key={ix} style={{ border: "5px solid black", textAlign: "center", fontSize: '20px', backgroundColor: "yellow", fontWeight: "bold" }}>
                  <td style={{ border: "5px solid black" }}>{el.date}</td>
                  <td style={{ border: "5px solid black" }}>{el.subject}</td>
                  <td style={{ border: "5px solid black" }}>{el.teacher}</td>
                  <td style={{ border: "5px solid black", textAlign: "center" }}>{showAttendence(el.action)}</td>
                </tr>
              })}
            </tbody>
          </table> */}

          <table className="w-full max-w-5xl mx-auto border-2 border-gray-700 rounded-md overflow-hidden">
            <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 text-sm uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Subject</th>
                <th className="px-4 py-3 text-left">Teacher</th>
                <th className="px-4 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {attendence.map((el, ix) => (
                <tr
                  key={ix}
                  className="bg-gray-700 transition-colors duration-200"
                >
                  <td className="px-4 py-3 text-sm text-gray-800 dark:text-gray-100 border-white border border-l-0">{el.date}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 dark:text-gray-100 border-white border">{el.subject}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 dark:text-gray-100 border-white border">{el.teacher}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 dark:text-gray-100 border-white border border-r-0">
                    {showAttendence(el.action)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>


        </div>
      </div>
    </>
  )
}

export default Attendence