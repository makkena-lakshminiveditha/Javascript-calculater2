let btns = document.getElementsByClassName("btn");
let text = document.getElementById("text");
let str = '';
for (let btn of btns) {
    btn.onclick = function () {
        if (btn.textContent == "AC") {
            str = "";
            text.value = str;
        } else if (btn.textContent == "C") {
            str = str.substring(0, str.length - 1);
            text.value = str;
        } else if (btn.textContent == "=") {
            str = eval(str).toString(); 
            text.value = str;
        } else {
                if (btn.textContent === "÷") {
                    str += "/";
                } else {
                    str += btn.textContent;
                }
                text.value = str;
        }

    }
}
