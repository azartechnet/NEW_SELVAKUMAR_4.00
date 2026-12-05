"use client";

import {useEffect, useState} from "react";

/*export default function Home() {
    const [students, setStudents] = useState([]);
    useEffect(() => {
        fetch("/api/students")
            .then((res) => res.json())
            .then((data) => setStudents(data));
    }, []);
    return (
        <div>
            <h1>Students List</h1>
            <ul>
                {students.map((student) => (
                    <li key={student.id}>
                        {student.name} - Age: {student.age}
                    </li>
                ))}
            </ul>
        </div>
    );
}*/

//UI Concepts
export default function Home()
{
    const [students,setStudents]=useState([]);
    const [id,setId]=useState("");
    const [name,setName]=useState("");
    const [age,setAge]=useState("");

    //GET API

    async function getStudents()
    {
        const response=await fetch("/api/students");
        const data=await response.json();
        setStudents(data);
    }
    useEffect(()=>{
        getStudents();
    },[]);

    //POST API

    async function addStudent(e){
        e.preventDefault();
        const response=await fetch("/api/students",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                id:Number(id),
                name:name,
                age:Number(age)
            })
        })
        if(response.ok){
            alert("Added");
            setId("");
            setName("");
            setAge("");
            getStudents();
        }
    }
    return(
        <div>
            <h2>StudentRegister</h2>
            <form onSubmit={addStudent}>
                 <label>StudentID</label>
                 <input type="number" value={id} onChange={(e)=>setId(e.target.value)} required/>
                 <br/>
                 <br/>
                 <label>StudentName</label>
                 <input type="text" value={name} onChange={(e)=>setName(e.target.value)} required/>
                 <br/>
                 <br/>
                 <label>StudentAge</label>
                 <input type="number" value={age} onChange={(e)=>setAge(e.target.value)} required/>
                 <button type="submit">Submit</button>
            </form>
            <hr/>
            <h2>StudentDetails</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student)=>(
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.age}</td>

                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
