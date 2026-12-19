import db from "@/app/lib/db";
import StudentList from "./StudentList";

export default async function Home()
{
    //Fetch Students from MYSQL

    const [students]=await db.query(
        "select * from students"
    )
    return(
        <div>
           <StudentList students={students}/>
        </div>
    )
}