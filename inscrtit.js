function verif(event){
    if (event) {
        event.preventDefault();
    }
    nam=document.getElementById("name").value;
    surnam=document.getElementById("surname").value;
    ag=document.getElementById("age").value;
    emai=document.getElementById("em").value;
    pho=document.getElementById("tel").value;
    pas=document.getElementById("pass").value;
    cpas=document.getElementById("cpass").value;
    if(nam=="" || surnam=="" || ag=="" || emai=="" || pho=="" || pas=="" || cpas==""){
        alert("Please fill in all the fields.");
        return false;
    }
    if(pas!==cpas){
        alert("please check your password");
        return false;
    }
    if(!bla(pho) || pho.length!==8){
        alert("please check your phone number");
        return false;
    }
    localStorage.setItem("estConnecte", "true");
    s="you're  logged in :)"
    document.getElementById("res").innerText=s;
    return false;

}
function bla(ch) {
    if (ch.length === 0) {
        return false;
    }

    for (let i = 0; i < ch.length; i++) {
        if (!(ch[i] >= "0" && ch[i] <= "9")) {
            return false;
        }
    }

    return true;
}
function don(event){
    if (event) {
        event.preventDefault();
    }
    ba=document.getElementById("ban").value;
    if(ba==""){
        alert("Please fill in all the fields.");
        return false;
    }
    const estConnecte = localStorage.getItem("estConnecte") === "true";
    if(!estConnecte){
        alert("you need to sign in first :(");
        return false;
    }
    
    s="your money has been transferred :)"
    document.getElementById("re").innerText=s;
    return false;

}