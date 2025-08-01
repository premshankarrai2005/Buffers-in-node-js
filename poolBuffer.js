import {Buffer, constants} from "buffer";
import { buffer } from "stream/consumers";

console.log(constants.MAX_LENGTH);
console.log(constants.MAX_STRING_LENGTH);
const a = Buffer.alloc(4)
const b = Buffer.alloc(4)
const r = Buffer.allocUnsafe(4096)
Buffer.poolSize=10000
const s = Buffer.allocUnsafe(40)
const t = Buffer.allocUnsafe(40)
const c = Buffer.from('abc')
const bufferconcat = Buffer.concat([a,b])
console.log('End');