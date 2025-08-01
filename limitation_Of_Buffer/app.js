import fs from "fs/promises";

const a = await fs.readFile('./text.txt')
// const b = await fs.readFile()
// const c = await fs.readFile()


console.log(a);


