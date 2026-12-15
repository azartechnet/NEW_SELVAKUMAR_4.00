import db from "@/app/lib/db";

export const runtime="nodejs";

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
}