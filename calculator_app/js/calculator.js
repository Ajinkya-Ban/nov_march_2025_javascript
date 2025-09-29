function clearFields() {
    document.getElementById("num1").value = "";
    document.getElementById("num1").style.borderColor = "black";
    document.getElementById("num2").value = "";
    document.getElementById("num2").style.borderColor = "black";
    document.getElementById("operation").value = "select";
    document.getElementById("operation").style.borderColor = "black";
    document.getElementById("res").value = "";
    document.getElementById("num1").focus();

}

//the following code add event on clear button.
document.getElementById("btn_clear").addEventListener("click", clearFields);

// load the cursor when page will load
function loadCursor() {
    document.getElementById("num1").focus();
}

// perform the validations
function checkEmptyField() {
    if (document.getElementById("num1").value === "") {
        // alert("Please enter first number");
        document.getElementById("num1").focus();
        Swal.fire({
            title: "please enter an number1",
            icon: "info",
            draggable: true
        });
    } else if (document.getElementById("num2").value === "") {
        document.getElementById("num2").focus();
        Swal.fire({
            title: "please enter second number",
            icon: "info",
            draggable: true
        });
    } else if (document.getElementById("operation").value === "select") {
        document.getElementById("operation").focus();
        Swal.fire({
            title: "please select at least one operation",
            icon: "info",
            draggable: true
        });
    }
}

function do_task() {
    checkEmptyField();
    const txtfirst = document.getElementById("num1").value;
    const txtsecond = document.getElementById("num2").value;
    const selectOp = document.getElementById("operation").value;
    switch (selectOp) {
        case "+":
            var txtresult = parseInt(txtfirst) + parseInt(txtsecond)
            document.getElementById("res").value = txtresult.toString();
            break;
        case "-":
            var txtresult = parseInt(txtfirst) - parseInt(txtsecond)
            document.getElementById("res").value = txtresult.toString();
            break;

        case "*":
            var txtresult = parseInt(txtfirst) * parseInt(txtsecond)
            document.getElementById("res").value = txtresult.toString();
            break;
        case "/":
            try {
                var txtresult = parseInt(txtfirst) / parseInt(txtsecond)
                document.getElementById("res").value = txtresult.toString();
            } catch (error) {
                console.error(error.toString());
            }
            break;
        default:
            alert("Please enter correct input");
    }
}
// the following code perform the operations
document.getElementById("btn_doTask").addEventListener("click", do_task);

document.getElementById("num1").addEventListener("input", ()=>{
    if (document.getElementById("num1").value === "") {
        document.getElementById("num1").style.border = "2px solid red";
    }
    else{
        document.getElementById("num1").style.borderColor = "black";
    }
});
document.getElementById("num2").addEventListener("input", ()=>{
    if (document.getElementById("num2").value === "") {
        document.getElementById("num2").style.border = "2px solid red";
    }
    else{
        document.getElementById("num2").style.borderColor = "black";
    }
});

document.getElementById("operation").addEventListener("change", ()=>{
    if (document.getElementById("operation").value === "select") {
        document.getElementById("operation").style.outline = "none";
        document.getElementById("operation").style.border = "3px solid red";
    }
    else
    {
        document.getElementById("operation").style.outline = "none";
        document.getElementById("operation").style.borderColor = "green";
    }
})

document.onkeydown = function(e) {
    if (e.keyCode === 13) {
        do_task();
    }
    if(e.ctrlKey && e.keyCode===67) {
        clearFields()
    }
}
