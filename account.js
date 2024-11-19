document.addEventListener("DOMContentLoaded", () => {
    const socialLogin = document.getElementById("social-login");
    const socialPlatforms = [
        { name: "Google", class: "google" },
        { name: "Facebook", class: "facebook" },
        { name: "Twitter", class: "twitter" },
    ];

    // Dynamically create social login buttons
    socialPlatforms.forEach(({ name, class: className }) => {
        const button = document.createElement("button");
        button.textContent = `Sign in with ${name}`;
        button.classList.add(className);
        socialLogin.appendChild(button);

        button.addEventListener("click", () => {
            alert(`Redirecting to ${name} login...`);
        });
    });

    // Example form submission handlers
    document.getElementById("login-form").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Login form submitted!");
    });

    document.getElementById("signup-form").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Signup form submitted!");
    });

    document.getElementById("forgot-password-form").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Password reset link sent!");
    });
});

