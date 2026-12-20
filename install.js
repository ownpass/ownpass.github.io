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
