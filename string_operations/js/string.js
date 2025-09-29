function checkEmptyFields() {
    if (document.getElementById("input_text").value === "") {
        document.getElementById("input_text").focus();
        Swal.fire("please enter valid input fields.");
    }
}

function stringOperation(type) {
    let input = document.getElementById("input_text").value;
    let output = "";

    switch (type) {
        case "upper":
            checkEmptyFields();
            output = input.toUpperCase();
            break;
        case "lower":
            checkEmptyFields();
            output = input.toLowerCase();
            break;
        case 'reverse':
            checkEmptyFields();
            output = input.split("").reverse().join("");
            break;
        case 'length':
            checkEmptyFields();
            output = "Total Length = " + input.length;
            break;
        case 'trim':
            checkEmptyFields();
            output = input.trim();
            break;
        case 'trimstart':
            checkEmptyFields();
            output = input.trimStart();
            break;
        case 'trimend':
            checkEmptyFields();
            output = input.trimEnd();
            break;
        case 'replace':
            checkEmptyFields();
            old_text = prompt("Enter Old Text");
            new_text = prompt("Enter New Text");
            output = input.replace(old_text,new_text);
            break;

    }
    document.getElementById("output_text").value = output;
    let audio = document.getElementById("audio");
    audio.currentTime = 0;
    audio.play();

}

const clearFields = () => {
    document.getElementById("input_text").value = "";
    document.getElementById("output_text").value = "";
    document.getElementById("input_text").focus();
    let audio = document.getElementById("audio1");
    audio.currentTime = 0;
    audio.play();
}
