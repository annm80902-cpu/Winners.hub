const PASSCODE = "Winners2026";

/**
 * Handles tab switching logic
 */
function switchTab(tabId, event) {
    // Remove active class from all buttons and sections
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));

    // Add active class to selected
    event.currentTarget.classList.add('active');
    document.getElementById(tabId).classList.add('active');

    // Reset Admin view if leaving the tab
    if (tabId !== 'admin') {
        document.getElementById('admin-lock').classList.remove('hidden');
        document.getElementById('admin-content').classList.add('hidden');
        document.getElementById('passInput').value = "";
        document.getElementById('error-msg').innerText = "";
    }
}

/**
 * Password verification for Admin tab
 */
function checkPass() {
    const input = document.getElementById('passInput').value;
    const error = document.getElementById('error-msg');
    
    if (input === PASSCODE) {
        document.getElementById('admin-lock').classList.add('hidden');
        document.getElementById('admin-content').classList.remove('hidden');
        error.innerText = "";
    } else {
        error.innerText = "Incorrect passcode. Access denied.";
    }
}

/**
 * Adds a new question to the admin list
 */
function addQuestion() {
    const text = document.getElementById('qText').value;
    const type = document.getElementById('qType').value;
    const fileInput = document.getElementById('qImage');
    const list = document.getElementById('questionList');

    if (text.trim() === "") {
        alert("Please write a question first.");
        return;
    }

    const row = document.createElement('tr');
    
    // Check if an image was selected to show a small indicator
    const hasImage = fileInput.files.length > 0 ? " 🖼️" : "";

    row.innerHTML = `
        <td><strong>${type}</strong></td>
        <td>${text}${hasImage}</td>
        <td>
            <button class="remove-btn" onclick="removeQuestion(this)">❌</button>
        </td>
    `;

    list.appendChild(row);

    // Clear inputs for next entry
    document.getElementById('qText').value = "";
    document.getElementById('qImage').value = "";
}

/**
 * Removes a specific question row
 */
function removeQuestion(button) {
    if (confirm("Delete this question?")) {
        const row = button.closest('tr');
        row.remove();
    }
}
