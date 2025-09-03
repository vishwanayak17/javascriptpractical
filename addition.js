function add(){
  let  a =  parseInt(document.getElementById("num1").value);
  let b =    parseInt(document.getElementById("num2").value);

  let c = a + b ;

  console.log(c);

  document.getElementById("add").innerHTML = "Addition of two number :- " + c;
  
}
function sub(){
  let a = parseInt(document.getElementById("num1").value);
  let b = parseInt(document.getElementById("num2").value);
  let d = a - b;
  console.log(d);
  document.getElementById("sub").innerHTML = "Subtraction of two numbers:- " + d;
}
function mul(){
  let a = parseInt(document.getElementById("num1").value);
  let b = parseInt(document.getElementById("num2").value);
   let e = a * b;
   console.log(e);
   document.getElementById("mul").innerHTML = "Multiplication of two number:- " + e;
}
function div(){
  let a = parseInt(document.getElementById("num1").value);
  let b = parseInt(document.getElementById("num2").value);
   let f = a / b;
   console.log(f);
   document.getElementById("div").innerHTML = "Divison of two number:- " + f;
}
