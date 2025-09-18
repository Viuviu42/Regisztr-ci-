const button = document.getElementById("button")
const email = document.getElementById("email")
const jelszo1 = document.getElementById("jelszo1")
const jelszo2 = document.getElementById("jelszo2")
const error = document.getElementById("error")

button.addEventListener("click", ()=>{
    error.innerHTML = ""
    if(!email.value.includes("@")){
        error.innerHTML = "Nem megfelelő az email-je<br>"
    }

    if(!email.value.includes(".")){
        error.innerHTML = "Nem megfelelő az email-je<br>"
    }
    else
    {
        const email_array = email.value.split(".")
        if(email_array[email_array.length-1].length != 2 && email_array[email_array.length-1].length != 3){
           error.innerHTML = "Nem megfelelő az email-je<br>"   
        }
    }

    if(jelszo1.value == "" && jelszo2.value == "")
    {
        error.innerHTML += "Kérem adjon meg jelszót"
    }
    else if(jelszo1.value != jelszo2.value)
    {
        error.innerHTML += " Nem egyező jelszó"
    }
    
})