const editor = document.getElementById('editor');
const clearBtn = document.querySelector('.clear_btn');


editor.value = localStorage.getItem('editorText');

editor.addEventListener('input', () => {
    localStorage.editorText = editor.value;
});

clearBtn.addEventListener('click', () => {
    editor.value = '';
    delete localStorage.editorText;
});