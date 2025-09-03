const array = ["apple","orange","banana","Watermelon","banana"];
function remove(){
    let a = [...new Set(array)];
    array.push(a)
    document.getElementById("click").innerHTML = a;

}