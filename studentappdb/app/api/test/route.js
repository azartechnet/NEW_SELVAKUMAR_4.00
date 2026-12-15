import db from "@/app/lib/db";

export async function GET()
{
    try
    {
        const [result]=await db.query(
            "select NOW() as currentTime"
        )
        return Response.json({
            message:"MySQL Connected",
            databaseTime:result[0].currentTime
        })
    }
    catch(err)
    {
        return Response.json({
            message:"Database Not Connected",
            error:err.message
        },{status:500})
    }
}