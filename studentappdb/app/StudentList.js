"use client"
import { useState } from "react"

export default function StudentList({students})
{
    const [search,setSearch]=useState("");
    const [data,setData]=useState(students);


    //Form State
    const [form,setForm]=useState({
        name:"",
        email:"",
        course:""
    })
    const [message,setMessage]=useState("");

    //Handle Input changes

    function handleChange(e){
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }

    //Add Student

    async function handleSubmit(e){
        e.preventDefault();
        try
        {
             const response=await fetch(
                "/api/students",{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify(form)
                })
                const result=await response.json();
                if(!response.ok)
                {
                    throw new Error(result.message)
                }
                //Update UI
                setData((previous)=>[
                    result,...previous
                ])
                setMessage("Studend added...")
                //clear form

                setForm({
                    name:"",
                    email:"",
                    course:""
                })
        }
        catch(error)
        {
             setMessage(error.message)
        }
    }


    //search student

    const filteredStudents=students.filter((student)=>
    student.name.toLowerCase().includes(search.toLowerCase()))
    return(
        
        <div>
             <h1>Add Student</h1>

             <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="studentname"
                value={form.name} onChange={handleChange} required/>
                <input type="text" name="email" placeholder="studentemail"
                value={form.email} onChange={handleChange} required/>
                <input type="text" name="course" placeholder="studentcourse"
                value={form.course} onChange={handleChange} required/>

                <button type="submit">AddStudent</button>

                <p>{message}</p>
             </form>
            


            <hr/>

            <h2>Student Details</h2>
            <input type="text" placeholder="searchstudent" value={search} onChange={(e)=>setSearch(e.target.value)}/>
            <table border="1" cellPadding="10">
               <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Course</th>
                </tr>
               </thead>
               <tbody>
                   {filteredStudents.map((student)=>(
                        <tr key={student.id}>
                           <td>{student.id}</td>
                           <td>{student.name}</td>
                           <td>{student.email}</td>
                           <td>{student.course}</td>
                        </tr>
                   ))}
               </tbody>
            </table>
            <h3>Total Students:{filteredStudents.length}</h3>
        </div>
    )
}