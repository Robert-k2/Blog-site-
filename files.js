const fs = require( 'fs');

//reading files

/*fs.readFile('./docs/blog12.txt', (err, data )=>{ 
if (err) {
    console.log( err ); 
}
console.log (data);
});

console.log( 'last line'); 

//writing files

fs.writeFile( './docs/blog1.txt', 'hello, world', ()=>{
    console.log('file was written'); 
}); 

fs.writeFile('./docs/blog2.txt','hello again file two', ()=>{ 
    console.log('file2 was written'); 
}); 

//directories 
if(!fs.existsSync('./assets')){
fs.mkdir('./asset', (err) => { 
    if(err) { 
        console.log( err); 
    }
    console.log('folder created'); 
}); 
} else {
    fs.rmdir('./assets', (err) => {
        if(err) {
            console.log(err)
        }
        console.log('folder deleted'); 
    })
}

*/

//delete files 

if(fs.existsSync('./docs/deleteme.txt')){
fs.unlink('./docs/deleteme.txt', ( err) => {
if(err){console.log(err) }
console.log('File deleted'); 
})
}





