// Mock User Data
const mockUser = {
    id: "usr_889922",
    name: "Alex Tester",
    email: "test@anantix.com"
};

// Application Constants (From your provided snippet)
const WIDGET_URL = "http://localhost:3000/widget.js";
const WIDGET_ID = "9158591c-3871-4510-b961-80894112932d";
const WIDGET_TOKEN = "ANT-748586c6-c0a8-4f67-9369-702b4f475ac41783407305294";

document.addEventListener("DOMContentLoaded", () => {
    checkAuthState();
});

// Checks if user is logged in via localStorage and updates UI/Widget
function checkAuthState() {
    const user = JSON.parse(localStorage.getItem("anantix_user"));
    const loginSection = document.getElementById("login-section");
    const storeSection = document.getElementById("store-section");
    const authButton = document.getElementById("auth-button");
    const greeting = document.getElementById("user-greeting");

    if (user) {
        // User is LOGGED IN
        loginSection.className = "hidden";
        storeSection.className = "visible";
        authButton.innerText = "Logout";
        greeting.innerText = `Welcome, ${user.name}!`;
        
        loadWidget(user);
    } else {
        // User is ANONYMOUS
        loginSection.className = "visible";
        storeSection.className = "hidden";
        authButton.innerText = "Login";
        greeting.innerText = "Welcome, Guest!";
        
        loadWidget(null);
    }
}

// Simulate Login
function login() {
    localStorage.setItem("anantix_user", JSON.stringify(mockUser));
    checkAuthState();
}

// Simulate Logout
function toggleAuth() {
    const user = localStorage.getItem("anantix_user");
    if (user) {
        localStorage.removeItem("anantix_user"); // Logout
    } else {
        login(); // Login
    }
    checkAuthState();
}

// Dynamically injects the correct script tag based on auth state
function loadWidget(user) {
    const container = document.getElementById("widget-container");
    
    // Clear any existing widget scripts before loading a new one
    container.innerHTML = ""; 

    // Create a new script element
    const script = document.createElement("script");
    script.src = WIDGET_URL;
    script.defer = true;
    
    // Set common attributes
    script.dataset.id = WIDGET_ID;
    script.dataset.token = WIDGET_TOKEN;

    if (user) {
        // Add Authenticated properties
        const userInfo = {
            type: "logged-in",
            id: user.id,
            name: user.name,
            email: user.email
        };
        script.dataset.userInfo = JSON.stringify(userInfo);
        console.log("Loading Authenticated Widget...");
    } else {
        // Add Anonymous properties
        script.dataset.user = "anonymous";
        console.log("Loading Anonymous Widget...");
    }

    // Append script to DOM (this triggers the browser to fetch and execute it)
    container.appendChild(script);
}