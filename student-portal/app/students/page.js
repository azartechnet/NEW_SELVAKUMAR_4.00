import Link from "next/link";

export default function Students()
{
    const students = [
        "azar",
        "mohamed",
        "selvakumar",
        "karthick",
        "sathish",
    ]
    return(
        <div>
            <h1>Students</h1>
             {students.map((name,index)=>(
                <p key={index}>
                    {index+1}.{name}
                </p>
             ))}
             <Link href="/">GoHome</Link>
        </div>
    )
}