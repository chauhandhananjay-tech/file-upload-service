//promises
/*let r = 30;
let h = 0;

let waitingData = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(50)
    }, 3000)
})

waitingData.then((data) => {
    h = data;
    console.log(r + h)
})*/


// callback function architecture

//call stack
// node API
// call back

console.log('programme start')

setTimeout(() => {
    console.log('2 second')
}, 2000)


setTimeout(() => {
    console.log('1 second')
}, 1000)

console.log('programm end')


