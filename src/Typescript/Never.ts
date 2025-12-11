function loopFunction(): never{
    while (true){
        console.log("loop");
    }
}

function simple():never{
    // console.log("loop");// A function returning 'never' cannot have a reachable end point.ts
    throw new Error ("output and data "); // it will work here
}