(function() {
    window.sendMail = function() {
        // Get the submit button
        const submitButton = document.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        var params = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            message: document.getElementById("message").value,
        };

        const serviceID = "service_1yz2er2";
        const templateID = "template_pkjksif";

        emailjs.send(serviceID, templateID, params)
            .then(res => {
                document.getElementById("name").value = "";
                document.getElementById("email").value = "";
                document.getElementById("message").value = "";
                console.log(res);
                alert("Your message sent successfully!!");
                
                // Reset button state
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            })
            .catch(err => {
                console.log(err);
                alert("Error sending message. Please try again.");
                
                // Reset button state
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            });
    };
})();