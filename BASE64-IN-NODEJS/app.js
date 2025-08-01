import fs from "fs/promises";

// const a = await fs.readFile('file.txt','base64')
// console.log(a); //YWJj

// fs.writeFile('file1.txt','YWJj','base64') //abc

// const buffer = Buffer.from('YWJj', 'base64'); // decode base64 → abc
// console.log(buffer.toString()); // abc


//image to base64
// const bufferContent = await fs.readFile('favicon/favicon-16x16.png')

// const a = bufferContent.toString('base64')

// console.log(a);

// fs.writeFile('file2.txt',a)



//////////base64 to image even if i delete to image file then also we can creaate by base64 character

 const base_64 =await fs.readFile('file2.txt','utf-8')
 
 const image = fs.writeFile('emoji.png',base_64,'base64')
 
//  ORRR

// fs.writeFile('emoji.png','iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAktJREFUOE+Nk01oE0EUx/9vN58tIoKKKKKgBETQ0g9KEquQioKIJ4XeRGtsL1bwWkREevPSXjQlQfAggh48iGgpEQ00SIjUgkhalYoookJJTJr9mNknO2ta09biwA7Mf9777bwvworFs7E2gAbASAC827umeRCyAKcoMjX9tws1Dvw5GsYijQJ0wfVYCf5zZoDTaOHLtDNfV2h3U851egqmw/9wbJKl7eT0Co5TLF/3AKXYOEDJ/3FWNgwYZSsd7i4kScXM9HqdZ6/JtWqChSk6iWfjt8AYbFh9+qZh4pUPpxM2Nm1gJS/8IjzM+nGsW2DXNkdpwnRgVe0UcSleAhBpAK6MhjHzMYRThxYxdMZU8tiDIB69DKE9InDzUk1p0nZgVKw54lLMBCjQAFzPBJEt+nH+pIWzJywl330SQOZxAIkOG9f6PagLMMu23QSomwAzMPNeR9c+CV33sFIChXc6DuyVIALCQcA2JOyqcAHLIQynQhgZMNYtxvDtEEYGDRgVG9KWc01JvDfhx46tjCNtYk3Ii2kfvnwn9PVaqC9YbjXHm8roPvXGnSB6uwR6DsomSO6NjsmCD1fPmRBV9+8Ok8adqxpJSOD+pB9vP+jYvsUr49cfhP17JPqO2pB1AWFIEDjdGi8ml1pZlvFM92k9jSlwk/mz7I3E5o0MdhhWVajsA5xrpcByK6vunIqGDV2MaX6tX/NpRJoXgSMZ0nLU55oRONNCgSF3Dlxh1dTV8h3tYLrI4AQxqXFm4nlmeq5pnGqNFt22X1q/AdOtFcyAcp0ZAAAAAElFTkSuQmCC','base64')
