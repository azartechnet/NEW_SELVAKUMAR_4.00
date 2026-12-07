let students=[
    {id:101,name:"azar",age:20},
    {id:102,name:"mohamed",age:30},
    {id:103,name:"raja",age:34}
]

//GET view students

export async function GET()
{
    return Response.json(students);
}

//POST -Add students

export async function POST(request)
{
    const body=await request.json();

    const newStudent={
        id:Date.now(),
        name:body.name,
        age:Number(body.age)
    };
    students.push(newStudent);
    return Response.json(newStudent,{status:201});
}

//Delete --Delete the student
// http://localhost:3000/api/students?id=101
export async function DELETE(request){
    const {searchParams}=new URL(request.url);
    const id=Number(searchParams.get("id"));

    students=students.filter((student)=>student.id!==id);

    return Response.json({
        message:"Student deleted.."
    })
}