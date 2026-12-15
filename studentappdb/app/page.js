import db from "@/app/lib/db";

export default async function Home()
{
    //Fetch Students from MYSQL

    const [students]=await db.query(
        "select * from students"
    )
    return(
        <div>
            <h1>Student Management Details</h1>
            <table border="1">
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Course</th>
                </tr>
                
                    {students.map((student)=>(
                        <tr key={student.id}>
                           <td>{student.id}</td>
                           <td>{student.name}</td>
                           <td>{student.email}</td>
                           <td>{student.course}</td>
                        </tr>
                    ))}
                
            </table>
        </div>
    )
}