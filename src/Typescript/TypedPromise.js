"use strict";
/*
 
*/
Object.defineProperty(exports, "__esModule", { value: true });
function complexLogic() {
    return new Promise((resolved) => {
        setTimeout(() => {
            resolved({
                name: 'anil',
                id: 10,
                email: 'anil@codestepbystep'
            });
        }, 2000);
    });
}
async function handlePromise() {
    try {
        const result = await complexLogic();
        console.log(result);
    }
    catch (error) {
        console.error("Error:", error);
    }
}
handlePromise();
//# sourceMappingURL=TypedPromise.js.map