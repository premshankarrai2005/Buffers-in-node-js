const a = new ArrayBuffer(8)

/***  Types Of TypedArray   ***/
         //Int8Array
         //Int16Array
         //Int32Array
         //BigInt64Array

         //Uint8Array
         //Uint8ClampedArray
         //Uint16Array
         //Uint32Array
         //BigUint64Array

         //Float32Array
         //Float64Array

const uint8Array= new Uint8Array(a)  // Uint8Array(8) [ 0, 0, 0, 0,0, 0, 0, 0 ] 
// const uint16Array= new Uint16Array(a) //Uint16Array(4) [ 0, 0, 0, 0 ] and the length of array buffer should be multiple of 2.
// const uint32Array= new Uint32Array(a) //Uint32Array(2) [ 0, 0 ] and the length of array buffer should be multiple of 4.
// const bigUint64Array= new BigUint64Array(a) //BigUint64Array(1) [ 0n ] and the length of array buffer should be multiple of 8.

uint8Array[0]=0x32
uint8Array[1]=0x32
uint8Array[2]=0x32
uint8Array[3]=0x32
uint8Array[4]=0x32
uint8Array[5]=0x32
uint8Array[6]=0x32
uint8Array[7]=0x32

console.log(a);
console.log(uint8Array);
// console.log(uint16Array);
// console.log(uint32Array);
// console.log(bigUint64Array);