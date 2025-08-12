// Load stories on homepage
if (document.getElementById('storyList')) {
    const stories = JSON.parse(localStorage.getItem('stories')) || [];
    const storyList = document.getElementById('storyList');

    if (stories.length === 0) {
        storyList.innerHTML = "<p>No stories yet. Check back later!</p>";
    } else {
        storyList.innerHTML = stories.map((story, index) => `
            <div class="story-preview">
                <h2>${story.title}</h2>
                <img src="${story.image}" alt="Story Image" style="max-width:100%;border-radius:8px; margin-bottom: 10px; margin-top: 10px;">
                <p>${story.content.substring(0, 150)}...</p>
                <a class="read-more" href="story.html?id=${index}">Read More</a>
            </div>
        `).join('');
    }
}

// Save story from admin page
if (document.getElementById('storyForm')) {
    document.getElementById('storyForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const title = document.getElementById('title').value;
        const image = document.getElementById('image').value;
        const content = document.getElementById('content').value;

        let stories = JSON.parse(localStorage.getItem('stories')) || [];
        stories.push({ title, image, content });
        localStorage.setItem('stories', JSON.stringify(stories));

        alert("Story added successfully!");
        this.reset();
    });
}
