window.onload = function(){

    var sidemenu = document.getElementById("sidemenu");

    window.openmenu = function(){
        sidemenu.style.right = "0";
    }

    window.closemenu = function(){
        sidemenu.style.right = "-200px";
    }

};

function opentab(tabname, event){
    let tablinks=document.getElementsByClassName("tab-links");
    let tabcontents=document.getElementsByClassName("tab-contents");

    for(let tablink of tablinks){
        tablink.classList.remove("active-link");
    }
    for(let tabcontent of tabcontents){
        tabcontent.classList.remove("active-tab");
    }

    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}

let text="Web Developer";
let i=0;
function typing(){
    if(i<text.length){
        document.getElementById("typing").innerHTML+=text.charAt(i);
        i++;
        setTimeout(typing,100);
    }
}
typing();

AOS.init({
    duration:1000,
    once:true
});
function toggleTheme(){
    document.body.classList.toggle("light-mode");

    let btn = document.getElementById("themeBtn");
    if(document.body.classList.contains("light-mode")){
        btn.innerHTML="☀️";
    } else{
        btn.innerHTML="🌙";
    }
}
function searchFunc(){
    let input=document.getElementById("search").value.toLowerCase();
   function searchFunc(){
    let input = document.getElementById("search").value.toLowerCase();

    let items = document.querySelectorAll("h1, h2, h3, p, li");

    items.forEach(el => {
        let text = el.innerText.toLowerCase();

        if(text.includes(input)){
            el.style.display = "";
        } else {
            el.style.display = "none";
        }
    });
}
}
function openLogin(){
    document.getElementById("loginBox").style.display="flex";
}
function closeLogin(){
    document.getElementById("loginBox").style.display="none";
}

window.addEventListener("scroll", function () {
    let btn = document.getElementById("topBtn");

    if (!btn) return; // 🛡️ safety check

    if (window.scrollY > 300) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
});


function scrollToTop(){
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
// SEARCH FUNCTION
function searchFunc() {
    let input = document.getElementById("search").value.toLowerCase();
    let items = document.querySelectorAll("h1, h2, h3, p, li");

    items.forEach(el => {

        let text = el.textContent;

        // remove old highlight
        el.innerHTML = text;

        if (input !== "") {

            let regex = new RegExp(`(${input})`, "gi");

            // highlight matching text
            el.innerHTML = text.replace(
                regex,
                `<span class="highlight">$1</span>`
            );
        }
    });
}
// CHAT TOGGLE (DEFAULT CLOSED)
function toggleChat(){
    let chat = document.getElementById("chatbox");

    if(chat.style.display === "flex"){
        chat.style.display = "none";
    } else {
        chat.style.display = "flex";
    }
}

// SIMPLE CHATBOT
function chat(event){
    if(event.key === "Enter"){
        let input = document.getElementById("chatInput");
        let text = input.value.toLowerCase();

        let body = document.getElementById("chatBody");

        body.innerHTML += "<p><b>You:</b> " + text + "</p>";

        let reply = "I don't understand 🤖";

        if(text.includes("hi")){
            reply = "Hello Kavi 👋";
        }
        else if(text.includes("html")){
            reply = "HTML builds structure";
        }
        else if(text.includes("css")){
            reply = "CSS styles the website";
        }
        else if(text.includes("js")){
            reply = "JavaScript adds logic";
        }

        body.innerHTML += "<p><b>Bot:</b> " + reply + "</p>";

        input.value = "";
        body.scrollTop = body.scrollHeight;
    }
}