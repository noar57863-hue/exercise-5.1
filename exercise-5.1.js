const leftPad = require('left-pad');
const {titleCase} = require('title-case');
const str = "hello world";
let r="";
for (let i= 1;i<=15;i++){
    if(i%2!==0){
 const padded = leftPad(titleCase(str) ,str.length+i);
    console.log(padded);
    r+=padded+"\n";
    }
    else{
 const padded = leftPad(str ,str.length+i);
    console.log(padded);
    r+=padded+"\n";
    }
   
}
const fs = require('fs');
fs.writeFileSync('output.txt',r);