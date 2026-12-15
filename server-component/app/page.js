//Server Components
import StudentList from './StudentList'
export default function Home()
{
  const students=[
    {
      id:1,
      name:"Azar",
      course:"reactjs"
    },
    {
      id:2,
      name:"mohamed",
      course:"java"
    }
  ]
  return(
    <div>
      <h1>StudentManagementSystem</h1>
      <StudentList students={students}/>
    </div>
  )
}