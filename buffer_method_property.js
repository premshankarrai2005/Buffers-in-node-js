import {Buffer} from "buffer";
import fs from "fs/promises"
// const nodeBuffer = Buffer.from("Hello  World",'utf-16le')
// console.log(nodeBuffer);

// console.log(nodeBuffer.toString('utf-8'));


// fs.writeFile('text1.txt',nodeBuffer)



// methods
// const nodeBuffer = Buffer.from("Hello  World")
// const nodeBuffer2 = Buffer.alloc(8)
// nodeBuffer2.write('abcdefgf') //abcdefgf
//  nodeBuffer2.write('abcdefgfhdfgsdf')  //abcdefgf
// console.log(nodeBuffer2);
// console.log(nodeBuffer2.toString()); //abcdefgf

// methods
// console.log(nodeBuffer2.toString());
// console.log(nodeBuffer2.toJSON());  //  type: 'Buffer',data: [97,  98,  99, 100,101, 102, 103, 102]}
// console.log(nodeBuffer2.slice(5).toString());  //  fgf
// console.log(nodeBuffer2.subarray(5).toString());  //  fgf   it also same as slice but slice is deprecated.


// copy
// const source = Buffer.from("Hello  World")
// const target = Buffer.alloc(8)
// target.write('shankar')
// source.copy(target,2,3,5)//2->in target starting value   //3->source me kaha secopy start ho //5-> kaha pe end ho
// console.log(target.toString());//shlokar
// console.log(source.toString());

// fill method
// const buffer =Buffer.alloc(8)
// buffer.fill(0x61)
// console.log(buffer); //<Buffer 61 61 61 61 61 61 61 61>