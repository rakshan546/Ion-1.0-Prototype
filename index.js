(function() {
    const ION_ID = document.currentScript.getAttribute('data-ion-id');
    console.log("Ion 1.0 Initialized for Client:", ION_ID);
    window.IonChat = async (message) => {
        const response = await fetch('https://your-api-url.com/chat', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                client_id: ION_ID,
                message: message,
                metadata: { url: window.location.href }
            })
        });
        return response.json();
    };
})();
