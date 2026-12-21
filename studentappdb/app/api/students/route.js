/*import db from "@/app/lib/db";

export const runtime="nodejs";

//Add the data

export async function POST(request)
{
    try
    {
        const {name,email,course}=await request.json();
        if(!name?.trim()||!email?.trim()||!course?.trim())
        {
            return Response.json(
                {message:"All fields are required"},
                {status:400}
            )
        }

        const [result]=await db.execute(`INSERT into students(name,email,course)values(?,?,?)`,
            [name.trim(),email.trim(),course.trim()]
        )
        return Response.json(
            {
                message:"Studend added..",
                id:result.insertId,
                name:name.trim(),
                email:email.trim(),
                course:course.trim()
            },
            {status:201}
        )
    }
    catch(error)
    {
        console.log(error);
    }
}


//get All students
export async function GET()
{
    try
    {
        const [students]=await db.query(
            "select * from students order by id desc"
        )
        return Response.json({
            message:"Students Data Fetched",
            data:students
        })
    }
    catch(err)
    {
        console.error("GET API Error:",err)
        return Response.json({
            message:"Unable to fetch Students Details",
            error:err.message
        },{status:500})
    }
}*/


import db from "@/app/lib/db";

export const runtime = "nodejs";

// GET: Fetch students
export async function GET() {
  try {
    const [students] = await db.query(
      "SELECT * FROM students ORDER BY id DESC"
    );

    return Response.json({
      message: "Students fetched successfully",
      data: students
    });

  } catch (error) {
    console.error("GET Error:", error);

    return Response.json(
      { message: error.message },
      { status: 500 }
    );
  }
}

// POST: Add student
export async function POST(request) {
  try {
    const { name, email, course } = await request.json();

    if (!name?.trim() || !email?.trim() || !course?.trim()) {
      return Response.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const [result] = await db.execute(
      `INSERT INTO students (name, email, course)
       VALUES (?, ?, ?)`,
      [name.trim(), email.trim(), course.trim()]
    );

    return Response.json(
      {
        message: "Student added successfully",
        id: result.insertId,
        name: name.trim(),
        email: email.trim(),
        course: course.trim()
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("POST Error:", error);

    return Response.json(
      {
        message: "Unable to add student",
        error: error.message
      },
      { status: 500 }
    );
  }
}
