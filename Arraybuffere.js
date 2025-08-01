let a = new ArrayBuffer(4)
// let view0 = new DataView(a,1)  // from 1 index access of a buffer 
let view = new DataView(a)
view.setInt8(0,80);   //50
view.setInt8(1,0x34); //34
// view.setInt8(2,0b0100110); //26
// view.setInt8(3,0o123); 





// view.setInt8(3,-4); //fc -> -4   or  //fc -> 252
// getInt8 read as signed value
// console.log(view.getInt8(3)); //fc -> -4

// getUint8 read as unsigned value
// console.log(view.getUint8(3)); //fc -> 252




view.setInt8(2,135)
// getInt8 read as signed value
console.log(view.getInt8(2)); //fc -> -121

// getUint8 read as unsigned value
console.log(view.getUint8(2)); //fc -> 135





// console.log(a);
console.log(view);
