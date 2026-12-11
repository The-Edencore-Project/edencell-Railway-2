let council;

function init() {
    const status = document.getElementById('status');
    const logDiv = document.getElementById('log');
    
    log('✅ Railway module loaded');
    
    council = createCouncil();
    log(`✅ Council ready — ${council.length} councillors`);
    
    status.textContent = '🚂 Edencell Railway — Ready!';
    log('✅ All systems go!');
}

function log(msg) {
    const logDiv = document.getElementById('log');
    if (logDiv) {
        logDiv.innerHTML += msg + '<br>';
    }
    console.log(msg);
}

window.onload = init;
