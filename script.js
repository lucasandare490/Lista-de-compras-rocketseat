const form = document.getElementById('item-form');
const input = document.getElementById('item-input');
const list = document.getElementById('shopping-list');
const alertBox = document.getElementById('alert-container');

const initialItems = ["Pão de forma", "Café preto", "Suco de laranja", "Bolacha"];

window.onload = () => initialItems.forEach(item => createItem(item));

form.onsubmit = (e) => {
    e.preventDefault();
    if (input.value.trim() === "") return;
    createItem(input.value);
    input.value = "";
};

function createItem(text) {
    const li = document.createElement('li');
    li.className = 'item';
    li.innerHTML = `
        <div class="item-left">
            <input type="checkbox">
            <span>${text}</span>
        </div>
        <button class="delete-btn"><i class="ph ph-trash"></i></button>
    `;

    li.querySelector('.delete-btn').onclick = () => {
        li.remove();
        showAlert();
    };

    list.appendChild(li);
}

function showAlert() {
    alertBox.classList.remove('hidden');
    setTimeout(() => alertBox.classList.add('hidden'), 3000);
}

document.querySelector('.close-alert').onclick = () => alertBox.classList.add('hidden');