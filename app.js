// Select elements
const noteForm = document.getElementById("note-form");
const noteTitle = document.getElementById("note-title");
const noteText = document.getElementById("note-text");
const notesContainer = document.getElementById("notes-container");
const searchInput = document.getElementById("search-input");
const clearAllBtn = document.getElementById("clear-all");

// Load notes from localStorage
let notes = getNotes();
let editIndex = null;

updateNotesDisplay();

// Listen for new note submission
noteForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (editIndex !== null) {
    updateNote();
  } else {
    addNote();
  }
});



// Add a new note
function addNote() {
  const title = noteTitle.value.trim();
  const text = noteText.value.trim();

  if (title === "" && text === "") return;

  // Get date and time
  const now = new Date();
  const createdAt = now.toLocaleString();

  const noteObject = { title, text, createdAt };
  notes.push(noteObject);
  saveNotes();
  updateNotesDisplay();

  // Clear inputs
  noteTitle.value = "";
  noteText.value = "";
}

// Display notes
function updateNotesDisplay(filteredNotes = notes) {
  notesContainer.innerHTML = "";

  if (filteredNotes.length === 0) {
    notesContainer.innerHTML = `<p style="text-align:center; color:var(--secondary)">No notes found.</p>`;
    return;
  }

  filteredNotes.forEach((note, index) => {
    const noteElement = createNoteElement(note, index);
    notesContainer.appendChild(noteElement);
  });
}

// Create one note element
function createNoteElement(note, index) {
  const div = document.createElement("div");
  div.className = "note";

  div.innerHTML = `
    <h2>${note.title || "Untitled"}</h2>
    <p>${note.text}</p>
    <button class="edit-button" title="Edit"> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="var(--secondary-color)"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg></button>
    <small>Created: ${note.createdAt}</small>
    <button class="delete-btn" title="Delete"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="var( --secondary-color)"><path d="m480-444.62-209.69 209.7q-7.23 7.23-17.5 7.42-10.27.19-17.89-7.42-7.61-7.62-7.61-17.7 0-10.07 7.61-17.69L444.62-480l-209.7-209.69q-7.23-7.23-7.42-17.5-.19-10.27 7.42-17.89 7.62-7.61 17.7-7.61 10.07 0 17.69 7.61L480-515.38l209.69-209.7q7.23-7.23 17.5-7.42 10.27-.19 17.89 7.42 7.61 7.62 7.61 17.7 0 10.07-7.61 17.69L515.38-480l209.7 209.69q7.23 7.23 7.42 17.5.19 10.27-7.42 17.89-7.62 7.61-17.7 7.61-10.07 0-17.69-7.61L480-444.62Z"/></svg></button>
    
  `;
 const deleteBtn = div.querySelector(".delete-btn");
const editBtn = div.querySelector(".edit-button");

deleteBtn.addEventListener("click", () => deleteNote(index));
editBtn.addEventListener("click", () => startEditing(index));

  return div;
}
function startEditing(index) {
  const note = notes[index];

  noteTitle.value = note.title;
  noteText.value = note.text;

  editIndex = index;  

  // Change button text to "Update Note"
  noteForm.querySelector("button").textContent = "Update Note";
}
function updateNote() {
  notes[editIndex].title = noteTitle.value.trim();
  notes[editIndex].text = noteText.value.trim();
  notes[editIndex].createdAt = new Date().toLocaleString(); // Update timestamp

  saveNotes();
  updateNotesDisplay();

  // Reset form
  editIndex = null;
  noteTitle.value = "";
  noteText.value = "";
  noteForm.querySelector("button").textContent = "Add Note";
}


// Delete one note
function deleteNote(index) {
  notes = notes.filter((_, i) => i !== index);
  saveNotes();
  updateNotesDisplay();
}

// Delete all notes
clearAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to delete ALL notes?")) {
    notes = [];
    saveNotes();
    updateNotesDisplay();
  }
});

// Search notes by title
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = notes.filter((note) =>
    note.title.toLowerCase().includes(query)
  );
  updateNotesDisplay(filtered);
});

// Save to localStorage
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Get notes from localStorage
function getNotes() {
  const data = localStorage.getItem("notes");
  return data ? JSON.parse(data) : [];
}

/*================THEME AND MODE================*/
const themeToggle = document.getElementById("theme-toggle");
const lightIcon = document.getElementById("light-icon");
const darkIcon = document.getElementById("dark-icon");

// Load saved theme
let theme = localStorage.getItem("theme") || "dark";
applyTheme(theme);

themeToggle.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  localStorage.setItem("theme", theme);
});

function applyTheme(mode) {
  document.body.className = mode;
  document.body.style.transition = "300ms ease"


  if (mode === "light") {
    lightIcon.style.display = "block";
    darkIcon.style.display = "none";
  } else {
    lightIcon.style.display = "none";
    darkIcon.style.display = "block";
  }
}
