let SQLancerProcess = null // Store the executing SQLancer process

// This POST will handle the request to start or stop SQLancer
export async function POST(req) {
    const data = await req.json();
    console.log(data.req);
    return Response.json({message : data});
}
