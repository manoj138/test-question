let str = "a"

str = str.toLowerCase();

if (str=== 'a' || str==='e' || str==='i'|| str==='o' ||str==='u') {
    console.log("is vovel");
}else if (str>= 'a' && str<='z') {
    console.log("its constant");  
}else{
    console.log("invalid Character");
}