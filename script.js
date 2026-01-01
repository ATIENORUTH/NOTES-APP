// Get elements
const noteTitle = document.getElementById("noteTitle");
const noteText = document.getElementById("noteText");
const addNoteButton = document.getElementById("addNoteButton");
const notesList = document.getElementById("notesList");

// Load notes from localStorage
let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Display saved notes on page load
notes.forEach(note => {
    addNoteToDOM(note.title, note.text, note.date);
});

// Add note button click
addNoteButton.addEventListener("click", function () {
    const title = noteTitle.value.trim();
    const text = noteText.value.trim();

    if (title === "" || text === "") {
        alert("Please fill in both title and note");
        return;
    }

    const date = new Date().toLocaleString();

    // Save note
    const note = { title, text, date };
    notes.push(note);
    localStorage.setItem("notes", JSON.stringify(notes));

    // Add to UI
    addNoteToDOM(title, text, date);

    // Clear inputs
    noteTitle.value = "";
    noteText.value = "";
});

// Function to display note
function addNoteToDOM(title, text, date) {
    const noteDiv = document.createElement("div");
    noteDiv.classList.add("note");

    const noteTitleEl = document.createElement("h3");
    noteTitleEl.textContent = title;

    const noteTextEl = document.createElement("p");
    noteTextEl.textContent = text;

    const dateEl = document.createElement("small");
    dateEl.textContent = date;
    dateEl.style.color = "#aaa";
    dateEl.style.display = "block";
    dateEl.style.marginTop = "8px";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
        notesList.removeChild(noteDiv);

        notes = notes.filter(note => 
            note.title !== title || note.text !== text || note.date !== date
        );

        localStorage.setItem("notes", JSON.stringify(notes));
    });

    noteDiv.appendChild(noteTitleEl);
    noteDiv.appendChild(noteTextEl);
    noteDiv.appendChild(dateEl);
    noteDiv.appendChild(deleteBtn);

    notesList.appendChild(noteDiv);
}
