function num(){
    let a = document.getElementById("name").value;
    let b = a.split("").reverse().join("");
    if ( a == b){
        document.getElementById("name1").innerHTML = "It is Palindrome";
    }
    else{
         document.getElementById("name1").innerHTML = "It is not Palindrome";
    }
}