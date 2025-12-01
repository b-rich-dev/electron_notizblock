
let allNotes = {
    'notesTitles': ['Zu Hause', 'Im Garten'],
    'notes': ['Müll rausbringen', 'Rasen mähen'],
    'trashNotes': [],
    'trashNotesTitles': [],
    'doneNotes': [],
    'doneNotesTitles': []
}


function init() {
    getFromLocalStorage();
    renderNotes();
    renderDoneNotes();
    renderTrashNotes();
}


function saveData() {
    let inputTitleRef = document.getElementById('title_input');
    let inputNoteRef = document.getElementById('note_input');

    let titleValue = inputTitleRef.value.trim();
    let noteValue = inputNoteRef.value.trim();

    if (titleValue === "" || noteValue === "") {
        myToast()
        return;
    }

    allNotes.notesTitles.push(titleValue);
    allNotes.notes.push(noteValue);

    saveToLocalStorage();
    renderNotes();

    inputTitleRef.value = "";
    inputNoteRef.value = "";
}


function myToast() {
    let toast = document.getElementById("toast");

    toast.className = "show";

    setTimeout(function () { toast.className = toast.className.replace("show", ""); }, 3000);
}


function saveToLocalStorage() {
    localStorage.setItem("allNotes", JSON.stringify(allNotes));
}


function getFromLocalStorage() {
    let storedNotes = JSON.parse(localStorage.getItem("allNotes"));

    if (storedNotes) {
        allNotes = storedNotes;
    }
}


function renderNotes() {
    let contentRef = document.getElementById('content')
    contentRef.innerHTML = "";

    for (let indexNote = 0; indexNote < allNotes.notes.length; indexNote++) {
        contentRef.innerHTML += getNoteTemplate(indexNote);
    }
}


function renderTrashNotes() {
    let trashContentRef = document.getElementById('trash_content')
    trashContentRef.innerHTML = "";

    for (let indexTrashNote = 0; indexTrashNote < allNotes.trashNotes.length; indexTrashNote++) {
        trashContentRef.innerHTML += getTrashNoteTemplate(indexTrashNote);
    }
}


function renderDoneNotes() {
    let doneContentRef = document.getElementById('done_content')
    doneContentRef.innerHTML = "";

    for (let indexDoneNote = 0; indexDoneNote < allNotes.doneNotes.length; indexDoneNote++) {
        doneContentRef.innerHTML += getDoneNoteTemplate(indexDoneNote);
    }
}


function renderDeleteNotes() {
    let trashContentRef = document.getElementById('trash_content')
    trashContentRef.innerHTML = "";

    for (let indexTrashNote = 0; indexTrashNote < allNotes.trashNotes.length; indexTrashNote++) {
        trashContentRef.innerHTML += getDeleteNoteTemplate(indexTrashNote);
    }
}


function moveNote(indexNote, startKey, destinationKey) {
    let note = allNotes[startKey].splice(indexNote, 1);
    allNotes[destinationKey].push(note[0]);

    let noteTitle = allNotes[startKey + 'Titles'].splice(indexNote, 1);
    allNotes[destinationKey + 'Titles'].push(noteTitle[0]);

    saveToLocalStorage();
    renderNotes();
    renderDoneNotes();
    renderTrashNotes();
}


function deleteNote(indexTrashNote) {
    allNotes.trashNotes.splice(indexTrashNote, 1);
    allNotes.trashNotesTitles.splice(indexTrashNote, 1);
    renderTrashNotes();
    saveToLocalStorage();
}


function toggleDone() {
    let doneRef = document.getElementById("resp_done");
    let trashRef = document.getElementById("resp_trash");

    doneRef.classList.toggle("resp_done_closed");

    if (!trashRef.classList.contains("resp_trash_closed")) {
        trashRef.classList.add("resp_trash_closed");
    }
}

function toggleTrash() {
    let trashRef = document.getElementById("resp_trash");
    let doneRef = document.getElementById("resp_done");

    trashRef.classList.toggle("resp_trash_closed");

    if (!doneRef.classList.contains("resp_done_closed")) {
        doneRef.classList.add("resp_done_closed");
    }
}