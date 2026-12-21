// Adds a copy button to every command block. Without JavaScript there is no button.
const status = document.createElement('p');
status.className = 'visually-hidden';
status.setAttribute('role', 'status');
document.body.append(status);

for (const block of document.querySelectorAll('.term')) {
    const button = document.createElement('button');
    let timer;

    button.type = 'button';
    button.className = 'copy-button';
    button.textContent = 'Copy';
    button.addEventListener('click', async () => {
        let message = 'Copied';
        try {
            await navigator.clipboard.writeText(block.querySelector('code').textContent);
        } catch {
            message = 'Copy failed';
        }
        button.textContent = status.textContent = message;
        clearTimeout(timer);
        timer = setTimeout(() => {
            button.textContent = 'Copy';
            status.textContent = '';
        }, 2000);
    });
    block.querySelector('figcaption').append(button);
}

// The database choice: shows only the commands for the chosen database. Without JavaScript the choice stays
// hidden and the commands of all three databases are shown, each labelled.
const choice = document.querySelector('.choice');

if (choice) {
    const show = () => {
        const selected = choice.querySelector('input:checked').value;
        for (const element of document.querySelectorAll('[data-db]')) {
            element.hidden = !element.dataset.db.split(' ').includes(selected);
        }
    };

    choice.hidden = false;
    choice.addEventListener('change', show);
    show();
}
