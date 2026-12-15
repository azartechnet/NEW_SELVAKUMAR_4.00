"use client";
import {useState} from "react";

export default function StudentList({students}){
    const [search,setSearch]=useState("");
    const filteredStudents=students.filter((student)=>
      student.name.toLowerCase().includes(search.toLocaleLowerCase())
    )
    return(
        <div>
             <input type="text" placeholder="SearchEmployee" value={search} onChange={(e)=>setSearch(e.target.value)}/>
            <h1>StudentDetails</h1>
            {/* {employees.map((emp) */}
            {filteredStudents.map((student)=>(
                <div key={student.id}>
                    <h3>{student.name}</h3>
                    <p>Course:{student.course}</p>
                    <button onClick={()=>alert(student.name)}>ViewStudent</button>
                    <hr/>
                </div>
            ))}
           
        </div>
        
    )

}