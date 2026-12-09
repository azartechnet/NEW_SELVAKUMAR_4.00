"use client"
import {useState,useEffect}from "react";

export default function Employee()
{
    const [employees,setEmployees]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [search,setSearch]=useState("");
    /*useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response)=>response.json())
        .then((data)=>{
            setEmployees(data);
        })
    },[])*/
    //ErrorHandling and Add Loading
    useEffect(()=>{
        async function fetchEmployees(){
            try
            {
               const response=await fetch("https://jsonplaceholder.typicode.com/users");
               if(!response.ok)
               {
                throw new Error("***API Error")
               }
               const data=await response.json();
               setEmployees(data);
            }
          
            catch(err)
            {
                  setError("****"+err.message);
            }
            finally
            {
                setLoading(false);
            }
        }
        fetchEmployees();
    },[]);
    if(loading){
        return<h2>Loading Employee...</h2>
    }
    if(error){
        return <h2>{error}</h2>
    }

    //Add Search EmployeeName

    const filteredEmployees=employees.filter((emp)=>
    emp.name.toLowerCase().includes(search.toLowerCase()));

    return(
        <div>
             <input type="text" placeholder="SearchEmployee" value={search} onChange={(e)=>setSearch(e.target.value)}/>
            <h1>EmployeeList</h1>
            {/* {employees.map((emp) */}
            {filteredEmployees.map((emp)=>(
                <div key={emp.id}>
                    <h3>{emp.name}</h3>
                    <p>username:{emp.username}</p>
                    <p>Email:{emp.email}</p>
                    <p>Phone:{emp.phone}</p>
                    <hr/>
                </div>
            ))}
           
        </div>
        
    )
}
