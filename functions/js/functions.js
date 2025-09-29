// function showMessage() {
//     Swal.fire({
//         title: "The Internet?",
//         text: "That thing is still around?",
//         icon: "question"
//     });
// }

// const showMessage = function(){
//     Swal.fire({
//         title: "The Internet?",
//         text: "That thing is still around?",
//         icon: "question"
//     });
// }


const showMessage = ()=>{
    Swal.fire({
        title: "The Internet?",
        text: "That thing is still around?",
        icon: "question"
    });
}
const loadCursor = ()=>{
    document.getElementById("txtname").focus()
}

// setTimeout(()=>{
//     console.log("Just Checking")
// },2000)

(function (){
console.log("Loading...")
})();

// document.getElementById("btnSubmit").addEventListener("mouseover", showMessage);
document.getElementById("txtname").addEventListener("input", showMessage);
document.getElementById("body").addEventListener("load", loadCursor);