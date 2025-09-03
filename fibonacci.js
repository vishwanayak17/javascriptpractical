function fibonacci(){
    let a = document.getElementById("num").value;
    let b = 0;
    let c = 1;
    let d ;
for(let i = 2 ; i < a ; i++){
    d = b + c ;
    b = c ;
    c = d;
}
document.getElementById("fi").innerHTML = d ;
}