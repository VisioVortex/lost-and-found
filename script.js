console.log("Index page loaded");

// Search button functionality
document.getElementById("searchBtn").addEventListener("click", function () {
  const q = document.getElementById("searchInput").value;
  const category = document.getElementById("categoryFilter").value;
  const date = document.getElementById("dateFilter").value;

  alert(
    "Search Query: " + q +
    "\nCategory: " + category +
    "\nSort by: " + date +
    "\n\n(Backend will be added later)"
  );
});
console.log("Login page loaded");

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const rememberMe = document.getElementById("rememberMe").checked;

  // Frontend validation / demo alert
  alert(
    "Email: " + email +
    "\nPassword: " + password +
    "\nRemember Me: " + rememberMe +
    "\n\nBackend will be implemented later!"
  );

  // Clear form (optional)
  loginForm.reset();
});
console.log("Register page loaded");

const registerForm = document.getElementById("registerForm");

if(registerForm){
  registerForm.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if(password !== confirmPassword){
      alert("Passwords do not match!");
      return;
    }

    // Frontend demo alert
    alert(
      "Name: " + name +
      "\nEmail: " + email +
      "\nPassword: " + password +
      "\n\nBackend registration will be added later!"
    );

    registerForm.reset();
  });
}
console.log("Create Post page loaded");

const postForm = document.getElementById("postForm");

if(postForm){
  postForm.addEventListener("submit", function(e){
    e.preventDefault();

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const location = document.getElementById("location").value;
    const category = document.getElementById("category").value;
    const priority = document.getElementById("priority").value;
    const image = document.getElementById("image").files[0];

    let imageName = image ? image.name : "No image uploaded";

    // Demo alert
    alert(
      "Title: " + title +
      "\nDescription: " + description +
      "\nLocation: " + location +
      "\nCategory: " + category +
      "\nPriority: " + priority +
      "\nImage: " + imageName +
      "\n\nBackend will be added later!"
    );

    postForm.reset();
  });
}
console.log("Single Post page loaded");

// Mark as Claimed button
const markClaimedBtn = document.getElementById("markClaimedBtn");
if(markClaimedBtn){
  markClaimedBtn.addEventListener("click", function(){
    alert("Item marked as claimed. Email notification will be sent (backend not implemented).");
  });
}

// Comments
const commentForm = document.getElementById("commentForm");
if(commentForm){
  commentForm.addEventListener("submit", function(e){
    e.preventDefault();

    const commentInput = document.getElementById("commentInput");
    const commentText = commentInput.value.trim();
    if(commentText === "") return;

    const commentsList = document.getElementById("commentsList");

    const newComment = document.createElement("div");
    newComment.classList.add("comment");
    newComment.innerHTML = `<strong>You:</strong> ${commentText}`;

    commentsList.appendChild(newComment);

    commentInput.value = "";
  });
}
console.log("Profile page loaded");

// Example: click on a post to show alert
const userPosts = document.getElementById("userPosts");
if(userPosts){
  userPosts.addEventListener("click", function(e){
    if(e.target.tagName === "A"){
      alert("Opening post details (static, backend not implemented yet).");
    }
  });
}
console.log("Admin page loaded");

const adminPosts = document.getElementById("adminPosts");

if(adminPosts){
  adminPosts.addEventListener("click", function(e){
    if(e.target.tagName === "BUTTON"){
      const action = e.target.textContent;
      const postTitle = e.target.closest(".post-card").querySelector("h3").textContent;

      alert(`Action: ${action}\nPost: ${postTitle}\n\nBackend not implemented yet.`);
    }
  });
}
