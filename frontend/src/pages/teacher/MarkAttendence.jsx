import React from 'react'
import TeacherHeader from '../../components/TeacherHeader'
import "./MarkAttendence.css"
import { useState } from 'react'
import { useEffect } from 'react';
function MarkAttendence() {
    const [date, setDate] = useState("");
    const [allStudents, setAllStudents] = useState([]);
    const [allClasses, setAllClasses] = useState([]);
    const [selectedClass, setSelectedClass] = useState("");
    const [selectedSubject, setSelectedSubject] = useState("");
    useEffect(() => {
        async function getData() {
            const res = await fetch("http://localhost:4400/teacher/getstudents", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId: localStorage.getItem("userId") })
            })
            const response = await res.json();
            setAllStudents(response.data);
        }
        async function getClasses() {
            const res = await fetch(`http://localhost:4400/teacher/classes/${localStorage.getItem("userId")}`);
            const response = await res.json();
            setAllClasses(response.data);
        }
        getClasses();
        getData();
    }, [])

    async function MarkAttendence(action, id, className) {
        const res = await fetch("http://localhost:4400/student/mark-attendence", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                id: id,
                action: action,
                date: date,
                className: className,
                subject: selectedSubject
            })
        })
        const response = await res.json();
        if (response.success) {
            const updatedStudentsData = allStudents.map((el, ix) => {
                console.log(el._id, id)
                if (el.id == id) {
                    el.attendence.push({
                        action: action,
                        date: date,
                        className: className,
                        subject: selectedSubject
                    })
                }
                return el;
            })
            console.log(updatedStudentsData)
            setAllStudents(updatedStudentsData);
        }
    }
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

    function calculateAttendence(attendence) {
        const presentActions = attendence.filter((el, ix) => el.action == "p").length;
        return Math.round(presentActions / attendence.length * 100);
    }
    return (
        <>
            <div className="flex w-screen h-screen">

                <TeacherHeader className="w-fit" />

                <div className="min-h-screen flex flex-col gap-10 items-center flex-1 bg-gray-200 overflow-auto">

                    <div className="logo text-5xl font-sans tracking-tight font-light bg-white w-full p-3 flex justify-between border-b border-gray-300">SMART ED</div>

                    <h1 className="text-5xl font-sans tracking-tight font-thin">MARK ATTENDANCE</h1>

                    <div className='flex items-center justify-around p-4 w-full'>

                        <input type="date" value={date} onChange={(e) => { setDate(e.target.value) }} className='border px-3 py-1 transition-all duration-200 text-lg  rounded-full' />

                        <select value={selectedClass} onChange={(e) => { setSelectedClass(e.target.value) }} className='border px-3 py-1 transition-all duration-200 text-lg rounded-full'>

                            <option value="" hidden >Select Class</option>

                            {allClasses.map((el, ix) => {
                                return <option value={el.name} key={ix} >{el.name}</option>
                            })}

                        </select>

                        <select value={selectedSubject} onChange={(e) => { setSelectedSubject(e.target.value) }} className='border px-3 py-1 transition-all duration-200 text-lg rounded-full'>

                            <option value="" hidden>Select Subject</option>

                            {allClasses.filter((el, ix) => {
                                return el.name == selectedClass
                            })[0]?.subject?.map((el2, ix2) => {
                                return <option value={el2} key={ix2}>{el2}</option>
                            })}

                        </select>

                    </div>

                    {(date != "" && selectedClass != "" && selectedSubject !== "") ? <table id='mark-attendence-table' className="w-full max-w-5xl mx-auto border-2 border-gray-700 rounded-md overflow-hidden">
                        <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 text-sm uppercase tracking-wider">
                        <tr>
                            <th className="px-4 py-3 text-left">Name</th>
                            <th className="px-4 py-3 text-left">Email</th>
                            <th className="px-4 py-3 text-left">Father Name</th>
                            <th className="px-4 py-3 text-left">Class</th>
                            <th className="px-4 py-3 text-left">Total Attendence</th>
                            <th className="px-4 py-3 text-left">Action</th>
                        </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {allStudents.map((el, ix) => {
                            if (el.class == selectedClass) {
                                return <tr key={ix} className="bg-gray-700 transition-colors duration-200">
                                    <td className="px-4 py-3 text-sm text-gray-800 dark:text-gray-100 border-white border">{el.name}</td>
                                    <td className="px-4 py-3 text-sm text-gray-800 dark:text-gray-100 border-white border">{el.email}</td>
                                    <td className="px-4 py-3 text-sm text-gray-800 dark:text-gray-100 border-white border">{el.fatherName}</td>
                                    <td className="px-4 py-3 text-sm text-gray-800 dark:text-gray-100 border-white border">{el.class}</td>
                                    <td className="px-4 py-3 text-sm text-gray-800 dark:text-gray-100 border-white border">{calculateAttendence(el.attendence) + "%"}</td>

                                    <td style={{ display: "flex", gap: "10px", justifyContent: "center", alignItems: "center" }} className="px-4 py-3 text-sm text-gray-800 dark:text-gray-100 border-white border">

                                        {el.attendence.filter((el2, ix2) => { return el2.date == date && el2.subject == selectedSubject }).length == 0 ?
                                            <>
                                            <button onClick={() => {
                                                MarkAttendence("p", el.id, el.class)
                                            }} style={{ height: "30px", width: "30%", backgroundColor: "blue", color: "white", cursor: "pointer" }}>Present</button>

                                                <button onClick={() => {
                                                    MarkAttendence("a", el.id, el.class)
                                                }} style={{ height: "30px", width: "30%", backgroundColor: "red", color: "white", cursor: "pointer" }}>Absent</button>

                                                <button onClick={() => {
                                                    MarkAttendence("l", el.id, el.class)
                                                }} style={{ height: "30px", width: "30%", backgroundColor: "green", color: "white", cursor: "pointer" }}>Late</button>

                                            </> : showAttendence(el.attendence.filter((el2, ix2) => { return el2.date == date && el2.subject == selectedSubject })[0].action)}
                                    </td>
                                </tr>
                                
                            }
                        })}
                        </tbody>

                    </table> : <div style={{ display: 'flex', justifyContent: "center" }}>
                        <h1>Select Date, Class And Subject First</h1>
                    </div>}

                </div>
            </div>
        </>
    )
}

export default MarkAttendence