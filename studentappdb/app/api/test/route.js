import db from "@/app/lib/db";

// export async function GET()
// {
//     try
//     {
//         const [result]=await db.query(
//             "select NOW() as currentTime"
//         )
//         return Response.json({
//             message:"MySQL Connected",
//             databaseTime:result[0].currentTime
//         })
//     }
//     catch(err)
//     {
//         return Response.json({
//             message:"Database Not Connected",
//             error:err.message
//         },{status:500})
//     }
// }


// import db from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  try {
    const [result] = await db.query(
      "SELECT NOW() AS currentTime, DATABASE() AS databaseName"
    );

    return Response.json({
      message: "Railway MySQL Connected Successfully",
      database: result[0].databaseName,
      databaseTime: result[0].currentTime
    });

  } catch (error) {
    console.error("Railway DB Error:", error);

    return Response.json({
      message: "Railway MySQL Connection Failed",
      error: error.message
    }, { status: 500 });
  }
}
