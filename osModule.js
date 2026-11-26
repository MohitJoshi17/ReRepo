const os = require("os");

const user = os.userInfo();
console.log(user);

console.log(`The system's uptime in seconds is ${os.uptime()}`)


const currentOS = {
    name : os.type(),
    release : os.release(),
    totalmem : os.totalmem(),
    freemem : os.freemem(),
    version : os.version(),
}

console.log(currentOS);