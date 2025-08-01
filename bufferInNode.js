import { Buffer } from "buffer";

const a = new ArrayBuffer(4)



// using typed array
const uint8Array = new Uint8Array(a);
uint8Array[0]=0x61
uint8Array[1]=0x62
uint8Array[2]=0x63
uint8Array[3]=0x64


//create using buffer
// const buffers = Buffer.alloc(4)
const buffer = Buffer.from(a);  //.from using when we already created ArrayBuffer upside there we not using alloc or allocunsafe .


// console.log(buffer.buffer == uint8Array.buffer);//true

console.log(uint8Array.toString()); // this one not change into string
console.log(buffer.toString()); // It change into string