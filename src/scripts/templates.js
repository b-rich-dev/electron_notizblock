function getNoteTemplate(indexNote) {
    return `<div class="p_tag">Titel: ${allNotes.notesTitles[indexNote]} Aufgabe: ${allNotes.notes[indexNote]} 
                <div class="row">
                    <button onclick="moveNote(${indexNote},'notes','doneNotes')" class="btn">&#10004;</button> 
                    <button onclick="moveNote(${indexNote},'notes','trashNotes')" class="btn">&#10008;</button>
                </div>
            </div>`;
}


function getDoneNoteTemplate(indexDoneNote) {
    return `<div class="p_tag2">Titel: ${allNotes.doneNotesTitles[indexDoneNote]} Aufgabe: ${allNotes.doneNotes[indexDoneNote]} 
                <div class="row">
                    <button onclick="moveNote(${indexDoneNote},'doneNotes','notes')" class="btn">&#8634;</button> 
                    <button onclick="moveNote(${indexDoneNote},'doneNotes','trashNotes')" class="btn">&#10008;</button>
                </div>
            </div>`;
}


function getTrashNoteTemplate(indexTrashNote) {
    return `<div class="p_tag2">Titel: ${allNotes.trashNotesTitles[indexTrashNote]} Aufgabe: ${allNotes.trashNotes[indexTrashNote]} 
                <div class="row">
                    <button onclick="moveNote(${indexTrashNote},'trashNotes','notes')" class="btn">&#8634;</button> 
                    <button onclick="deleteNote(${indexTrashNote})" class="btn">&#10008;</button>
                </div>
            </div>`;
}


function getDeleteNoteTemplate(indexTrashNote) {
    return `<p>${trashNotes[indexTrashNote]} ${indexTrashNote}</p>`;
}