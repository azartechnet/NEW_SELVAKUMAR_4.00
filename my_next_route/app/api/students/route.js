const students = [
  {
    id: 1,
    name: "John Doe",
    age: 20,
  },
  {
    id: 2,
    name: "Jane Smith",
    age: 22,
  },
  {
    id: 3,
    name: "Michael Johnson",
    age: 21,
  },
];

// GET - Fetch all students
export async function GET() {
  return Response.json(students, { status: 200 });
}

// POST - Add student
export async function POST(request) {
  const body = await request.json();
  const newStudent = {
    id: Math.floor(Math.random() * 1000),
    name: body.name,
    age: body.age,
  };
  students.push(newStudent);

  return Response.json(
    {
      message: "Student added successfully",
      student: newStudent,
    },
    { status: 201 }
  );
}