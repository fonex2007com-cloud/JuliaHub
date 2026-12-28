
/* ==========================
   DARK AND LIGHT MODE
========================== */

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "🌙";
    } else {
        themeButton.textContent = "☀️";
    }
});
let studentProfile = JSON.parse(
    localStorage.getItem("juliaHubProfile")
) || {
    name: "Campus Student",
    department: "",
    level: "",
    bio: "",
    picture: ""
};
/* ==========================
   DISCUSSIONS SYSTEM
========================== */

const discussionInput = document.getElementById("discussion-input");
const discussionButton = document.getElementById("discussion-button");
const discussionsContainer = document.getElementById("discussions-container");

// Load saved discussions

let discussions = [];

try {
    discussions = JSON.parse(
        localStorage.getItem("juliaHubDiscussions")
    ) || [];
} catch (error) {
    discussions = [];
}

// Save discussions

function saveDiscussions() {
    localStorage.setItem(
        "juliaHubDiscussions",
        JSON.stringify(discussions)
    );
}

//  Display discussion

function displayDiscussions() {

    discussionsContainer.innerHTML = "";

    if (discussions.length === 0) {
        discussionsContainer.innerHTML = `
            <p class="empty-discussions">
                No discussions yet. Be the first to start one! 💜
            </p>
        `;
        return;
    }

    discussions.forEach(function(discussion) {

        const card = document.createElement("div");
        card.classList.add("discussion-card");

        const author = document.createElement("div");
author.classList.add("discussion-author");

const avatar = document.createElement("div");
avatar.classList.add("discussion-avatar");

if (
    discussion.author === studentProfile.name &&
    studentProfile.picture
) {
    const image = document.createElement("img");

    image.src = studentProfile.picture;
    image.alt = discussion.author;

    avatar.appendChild(image);

} else {
    avatar.textContent = getInitials(discussion.author);
}

const authorName = document.createElement("h3");
authorName.textContent = discussion.author;

author.appendChild(avatar);
author.appendChild(authorName);

        const message = document.createElement("p");
        message.textContent = discussion.text;

        const date = document.createElement("small");
        date.textContent = new Date(
            discussion.date
        ).toLocaleString();

        card.appendChild(author);
        card.appendChild(message);
        card.appendChild(date);

        discussionsContainer.appendChild(card);

    });
}

// Publish a discussion

discussionButton.addEventListener("click", function() {

    const text = discussionInput.value.trim();

    if (text === "") {
        alert("Please write something first!");
        return;
    }

    const newDiscussion = {
        author: studentProfile.name,
        text: text,
        date: new Date().toISOString()
    };

    discussions.unshift(newDiscussion);

    saveDiscussions();
    displayDiscussions();

    discussionInput.value = "";

});
// Publish discussion when Enter is pressed
discussionInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        discussionButton.click();
    }
});

// Display saved discussions

displayDiscussions();

/* ==========================
   POST ELEMENTS
========================== */

const postInput = document.getElementById("post-input");
const postButton = document.getElementById("post-button");
const postsContainer = document.getElementById("posts-container");
/* ==========================
   NOTIFICATION SYSTEM
========================== */

const notificationsContainer = document.getElementById(
    "notifications-container"
);

let notifications = JSON.parse(
    localStorage.getItem("juliaHubNotifications")
) || [];

// Save notifications

function saveNotifications() {
    localStorage.setItem(
        "juliaHubNotifications",
        JSON.stringify(notifications)
    );
}

// Display notifications

function displayNotifications() {

    notificationsContainer.innerHTML = "";

    if (notifications.length === 0) {
        notificationsContainer.innerHTML = `
            <p class="empty-notifications">
                You're all caught up! 💜
            </p>
        `;
        return;
    }

    notifications.forEach(function(notification) {

        const item = document.createElement("div");
        item.classList.add("notification-item");

        item.textContent = notification.message;

        notificationsContainer.appendChild(item);

    });

}
// Create a new notification

function addNotification(message) {

    const newNotification = {
        message: message,
        date: new Date().toISOString()
    };

    notifications.unshift(newNotification);

    saveNotifications();
    displayNotifications();

}

// Display saved notifications when the page loads

displayNotifications();


/* ==========================
   STUDENT PROFILE ELEMENTS
========================== */


const studentNameInput = document.getElementById("student-name");
const studentDepartmentInput = document.getElementById("student-department");
const studentLevelInput = document.getElementById("student-level");
const studentBioInput = document.getElementById("student-bio");
const saveProfileButton = document.getElementById("save-profile");



// Display saved profile details

studentNameInput.value = studentProfile.name === "Campus Student"
    ? ""
    : studentProfile.name;

studentDepartmentInput.value = studentProfile.department;
studentLevelInput.value = studentProfile.level;
studentBioInput.value = studentProfile.bio;


/* ==========================
   POSTS STORAGE
========================== */

let posts = [];

try {
    posts = JSON.parse(localStorage.getItem("juliaHubPosts")) || [];
} catch (error) {
    posts = [];
}

// Save posts to browser storage

function savePosts() {
    localStorage.setItem(
        "juliaHubPosts",
        JSON.stringify(posts)
    );
}


/* ==========================
   GET STUDENT INITIALS
========================== */

function getInitials(name) {
    return name
        .trim()
        .split(/\s+/)
        .map(word => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
}


/* ==========================
   DISPLAY A POST
========================== */

function displayPost(postData) {

    const post = document.createElement("div");
    post.classList.add("post-card");

    // Student identity header

    const author = document.createElement("div");
    author.classList.add("post-author");

    const avatar = document.createElement("div");
avatar.classList.add("post-avatar");

if (
    postData.author === studentProfile.name &&
    studentProfile.picture
) {
    const profileImage = document.createElement("img");

    profileImage.src = studentProfile.picture;
    profileImage.alt = postData.author;

    avatar.appendChild(profileImage);

} else {
    avatar.textContent = getInitials(postData.author);
}

    const authorInfo = document.createElement("div");
authorInfo.classList.add("author-info");

const studentName = document.createElement("span");
studentName.textContent = postData.author;

const postTime = document.createElement("small");
postTime.classList.add("post-time");

const postDate = new Date(postData.date);

postTime.textContent = postDate.toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short"
});

authorInfo.appendChild(studentName);
authorInfo.appendChild(postTime);

author.appendChild(avatar);
author.appendChild(authorInfo);

    // Post text

    const paragraph = document.createElement("p");
    paragraph.textContent = postData.text;
    
// EDIT AND DELETE BUTTONS

const postActions = document.createElement("div");
postActions.classList.add("post-actions");

// EDIT BUTTON

const editButton = document.createElement("button");
editButton.textContent = "✏️ Edit";
editButton.classList.add("edit-button");

editButton.addEventListener("click", function() {

    const updatedText = prompt(
        "Edit your post:",
        postData.text
    );

    if (updatedText === null) {
        return;
    }

    if (updatedText.trim() === "") {
        alert("Your post cannot be empty!");
        return;
    }

    postData.text = updatedText.trim();

    paragraph.textContent = postData.text;

    savePosts();

});

// DELETE BUTTON

const deleteButton = document.createElement("button");
deleteButton.textContent = "🗑️ Delete";
deleteButton.classList.add("delete-button");

deleteButton.addEventListener("click", function() {

    const confirmDelete = confirm(
        "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) {
        return;
    }

    const postIndex = posts.indexOf(postData);

    if (postIndex !== -1) {
        posts.splice(postIndex, 1);
    }

    savePosts();

    displayAllPosts();

});

// ADD BUTTONS TO ACTION CONTAINER

postActions.appendChild(editButton);
postActions.appendChild(deleteButton);

    // Like button

    // Like button

const likeButton = document.createElement("button");
likeButton.classList.add("like-button");

function updateLikeButton() {
    likeButton.textContent = postData.liked
        ? "❤️ Liked 1"
        : "❤️ Like 0";
}

updateLikeButton();

likeButton.addEventListener("click", function() {

    postData.liked = !postData.liked;

    updateLikeButton();
    savePosts();

    if (postData.liked) {
        addNotification(
            "You liked a post by " + postData.author + ". ❤️"
        );
    }

});

    // Comment section

    const commentSection = document.createElement("div");
    commentSection.classList.add("comment-section");

    const commentInput = document.createElement("input");
    commentInput.type = "text";
    commentInput.placeholder = "Write a comment...";

    const commentButton = document.createElement("button");
    commentButton.textContent = "Comment";
    commentButton.classList.add("comment-button");

    const commentsContainer = document.createElement("div");
    commentsContainer.classList.add("comments-container");

    // Display saved comments

    postData.comments.forEach(function(commentText) {

        const comment = document.createElement("p");
        comment.textContent = "💬 " + commentText;

        commentsContainer.appendChild(comment);

    });

    // Add new comments

    commentButton.addEventListener("click", function() {

        const commentText = commentInput.value.trim();

        if (commentText === "") {
            alert("Please write a comment first!");
            return;
        }

        postData.comments.push(commentText);

        const comment = document.createElement("p");
        comment.textContent = "💬 " + commentText;

        commentsContainer.appendChild(comment);

        commentInput.value = "";

        savePosts();
        addNotification(
    "You commented on " + postData.author + "'s post. 💬"
);

    });

    // Assemble comment section

    commentSection.appendChild(commentInput);
    commentSection.appendChild(commentButton);
    commentSection.appendChild(commentsContainer);

    // Assemble complete post

   // Assemble complete post

post.appendChild(author);
post.appendChild(paragraph);
post.appendChild(postActions);
post.appendChild(likeButton);
post.appendChild(commentSection);


postsContainer.appendChild(post);
}


/* ==========================
   DISPLAY ALL SAVED POSTS
========================== */

function displayAllPosts() {

    postsContainer.innerHTML = "";

    posts.forEach(function(postData) {
        displayPost(postData);
    });

}

displayAllPosts();


/* ==========================
   PUBLISH A NEW POST
========================== */

postButton.addEventListener("click", function() {

    const postText = postInput.value.trim();

    if (postText === "") {
        alert("Please write something first!");
        return;

    }
    const newPost = {
       text: postText,
       author: studentProfile.name,
       date: new Date().toISOString(),
       liked: false,
       comments: []
};

    // Add newest post to the beginning

    posts.unshift(newPost);

    // Save posts

    savePosts();

    // Refresh displayed posts

    displayAllPosts();

    updateMyProfile();

    // Clear input

    postInput.value = "";

});
// Publish post when Enter is pressed
postInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        postButton.click();
    }
});


/* ==========================
   SAVE STUDENT PROFILE
========================== */

saveProfileButton.addEventListener("click", function() {

    const name = studentNameInput.value.trim();

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    const pictureInput = document.getElementById("student-picture");
    const pictureFile = pictureInput.files[0];

    function saveStudentProfile(pictureData) {

        studentProfile = {
            name: name,
            department: studentDepartmentInput.value.trim(),
            level: studentLevelInput.value.trim(),
            bio: studentBioInput.value.trim(),
            picture: pictureData
        };

        localStorage.setItem(
            "juliaHubProfile",
            JSON.stringify(studentProfile)
        );

        updateMyProfile();

        alert("Your student profile has been saved successfully! 💜");
    }

    if (pictureFile) {

        if (!pictureFile.type.startsWith("image/")) {
            alert("Please select a valid image!");
            return;
        }

        if (pictureFile.size > 1024 * 1024) {
            alert("Please choose an image smaller than 1MB!");
            return;
        }

        const reader = new FileReader();

        reader.onload = function() {
            saveStudentProfile(reader.result);
        };

        reader.readAsDataURL(pictureFile);

    } else {

        saveStudentProfile(studentProfile.picture || "");

    }

});
/* ==========================
   JOIN STUDENT COMMUNITIES
========================== */

// Load saved communities

let joinedCommunities = JSON.parse(
    localStorage.getItem("juliaHubCommunities")
) || [];

// Select all community buttons

const communityButtons = document.querySelectorAll(
    ".community-card button"
);

// Update button appearance

function updateCommunityButtons() {

    communityButtons.forEach(function(button) {

        const communityName = button.parentElement
            .querySelector("h3").textContent;

        if (joinedCommunities.includes(communityName)) {
            button.textContent = "Leave Community";
        } else {
            button.textContent = "Join Community";
        }

    });

}

// Handle joining and leaving

communityButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const communityName = button.parentElement
            .querySelector("h3").textContent;

        if (joinedCommunities.includes(communityName)) {

            joinedCommunities = joinedCommunities.filter(
                name => name !== communityName
            );

        } else {

            joinedCommunities.push(communityName);

            addNotification(
                "You joined " + communityName + "! 💜"
            );

        }

        localStorage.setItem(
            "juliaHubCommunities",
            JSON.stringify(joinedCommunities)
        );

        updateCommunityButtons();

    });

});

// Display saved memberships

updateCommunityButtons();
/* ==========================
   EXPLORE SEARCH SYSTEM
========================== */

const exploreSearch = document.getElementById("explore-search");
const exploreResults = document.getElementById("explore-results");

exploreSearch.addEventListener("input", function() {

    const searchText = exploreSearch.value.trim().toLowerCase();

    exploreResults.innerHTML = "";

    if (searchText === "") {
        exploreResults.textContent =
            "Start exploring your campus community! 💜";
        return;
    }

    let resultCount = 0;

    // SEARCH POSTS

    posts.forEach(function(post) {

        if (post.text.toLowerCase().includes(searchText)) {

            const result = document.createElement("div");
            result.classList.add("explore-result");

            result.textContent =
                "📝 Post by " + post.author + ": " + post.text;

            exploreResults.appendChild(result);

            resultCount++;
        }

    });

    // SEARCH DISCUSSIONS

    discussions.forEach(function(discussion) {

        if (discussion.text.toLowerCase().includes(searchText)) {

            const result = document.createElement("div");
            result.classList.add("explore-result");

            result.textContent =
                "💬 Discussion by " + discussion.author +
                ": " + discussion.text;

            exploreResults.appendChild(result);

            resultCount++;
        }

    });

    // SEARCH COMMUNITIES

    document.querySelectorAll(".community-card").forEach(function(card) {

        if (card.textContent.toLowerCase().includes(searchText)) {

            const result = document.createElement("div");
            result.classList.add("explore-result");

            result.textContent = "👥 " +
                card.querySelector("h3").textContent;

            exploreResults.appendChild(result);

            resultCount++;
        }

    });

    if (resultCount === 0) {
        exploreResults.textContent = "No results found. Try another search! 💜";
    }

});
/* ==========================
   DISPLAY MY STUDENT PROFILE
========================== */

function updateMyProfile() {

    // Display student information

    const profileAvatar = document.getElementById("profile-avatar");

if (studentProfile.picture) {

    profileAvatar.innerHTML = "";

    const profileImage = document.createElement("img");

    profileImage.src = studentProfile.picture;
    profileImage.alt = "Student profile picture";

    profileAvatar.appendChild(profileImage);

} else {

    profileAvatar.textContent =
        getInitials(studentProfile.name || "Campus Student");

}

    document.getElementById("profile-display-name").textContent =
        studentProfile.name || "Campus Student";

    document.getElementById("profile-display-department").textContent =
        studentProfile.department || "Department not added";

    document.getElementById("profile-display-level").textContent =
        studentProfile.level || "Level not added";

    document.getElementById("profile-display-bio").textContent =
        studentProfile.bio || "No bio added yet.";

    // Find this student's posts

    const myPosts = posts.filter(function(post) {
        return post.author === studentProfile.name;
    });

    // Display post count

    document.getElementById("profile-post-count").textContent =
        myPosts.length;

    // Display student's posts

    const myPostsContainer =
        document.getElementById("my-posts-container");

    myPostsContainer.innerHTML = "";

    if (myPosts.length === 0) {
        myPostsContainer.textContent =
            "You haven't published any posts yet. 💜";
        return;
    }

    myPosts.forEach(function(post) {

        const postCard = document.createElement("div");
        postCard.classList.add("my-post-card");

        postCard.textContent = post.text;

        myPostsContainer.appendChild(postCard);

    });

}

// Display profile when the page loads

updateMyProfile();
// MOBILE MENU

const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.querySelector(".sidebar");

menuToggle.addEventListener("click", function() {
    sidebar.classList.toggle("show-menu");
});
