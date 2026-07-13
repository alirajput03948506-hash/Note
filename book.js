// Swipe Support
let startX = 0;
let endX = 0;

const book = document.querySelector(".book");

book.addEventListener("touchstart", function(e){
    startX = e.changedTouches[0].screenX;
});

book.addEventListener("touchend", function(e){
    endX = e.changedTouches[0].screenX;

    if(startX - endX > 50){
        next();   // Left swipe → اگلا صفحہ
    }

    if(endX - startX > 50){
        prev();   // Right swipe → پچھلا صفحہ
    }
});let notes = JSON.parse(localStorage.getItem("bookNotes")) || [""];

function saveCurrent() {
    notes[current] = pages[current].querySelector("textarea").value;
    localStorage.setItem("bookNotes", JSON.stringify(notes));
}

function loadPages() {
    const book = document.querySelector(".book");

    document.querySelectorAll(".page").forEach(p => p.remove());

    notes.forEach((text, i) => {
        const page = document.createElement("div");
        page.className = "page";

        page.innerHTML = `
        <div class="pageNo">Page ${i + 1}</div>
        <textarea>${text}</textarea>
        `;

        page.querySelector("textarea").addEventListener("input", saveCurrent);

        book.insertBefore(page, document.querySelector(".controls"));
    });

    pages = document.querySelectorAll(".page");

    if (current >= pages.length) current = pages.length - 1;
    if (current < 0) current = 0;

    showPage();
}

function addPage() {
    saveCurrent();
    notes.push("");
    current = notes.length - 1;
    loadPages();
}

function deletePage() {
    if (notes.length == 1) return;

    notes.splice(current, 1);

    if (current > 0) current--;

    localStorage.setItem("bookNotes", JSON.stringify(notes));

    loadPages();
}

window.onload = loadPages;
function flipAnimation(){

    pages.forEach((page,index)=>{

        if(index<current){
            page.classList.add("flipped");
        }else{
            page.classList.remove("flipped");
        }

    });

    flipAnimation();
// Swipe Support
let startX = 0;
let endX = 0;

const book = document.querySelector(".book");

book.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

book.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;

    // Left Swipe → Next Page
    if (startX - endX > 60) {
        next();
    }

    // Right Swipe → Previous Page
    if (endX - startX > 60) {
        prev();
    }
});
}
function toggleDarkMode(){
    document.body.classList.toggle("dark");
}

function searchNote(){

    let word = document.getElementById("searchBox").value.toLowerCase();

    pages.forEach((page,index)=>{

        let text = page.querySelector("textarea").value.toLowerCase();

        if(text.includes(word)){
            current = index;
            flipAnimation();
        }

    });

}async function exportPDF() {

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF();

    pages.forEach((page, index) => {

        if (index > 0) pdf.addPage();

        const text = page.querySelector("textarea").value;

        pdf.setFontSize(16);
        pdf.text("Page " + (index + 1), 20, 20);

        const lines = pdf.splitTextToSize(text, 170);
        pdf.text(lines, 20, 35);

    });

    pdf.save("MyNotebook.pdf");
}const PASSWORD = "1234";

function unlock(){

    const pass = document.getElementById("password").value;

    if(pass === PASSWORD){

        document.getElementById("lockScreen").style.display = "none";
        document.getElementById("app").style.display = "block";

    }else{

        alert("Wrong Password!");

    }

}

