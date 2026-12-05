
let students=[]

//PUT update student

export async function PUT(request,{params})
{
    const {id}=await params;
    const body=await request.json();

    return Response.json({
        message:"Updated API called",
        studentId:id,
        updateData:body
    })
}

//DELET Delete Student

export async function DELETE(request,{params})
{
    const {id}=await params;

    return Response.json({
        message:"Delete API CALLED",
        studentId:id
    })
}