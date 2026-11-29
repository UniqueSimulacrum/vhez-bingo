function toggleCheatSheet() {
    const panel = document.getElementById('cheatsheet');

    if (panel.style.display === 'none') {
        panel.style.display = 'flex';
    } else {
        panel.style.display = 'none';
    }
}
