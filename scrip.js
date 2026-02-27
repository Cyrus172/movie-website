function displayHistory() {
    if (!currentUser) return;

    let key = "watchHistory_" + currentUser;
    let history = JSON.parse(localStorage.getItem(key)) || [];
    let historyDiv = document.getElementById("historyList");

    historyDiv.innerHTML = "";

    history.slice().reverse().forEach(function(movie) {
        let div = document.createElement("div");
        div.className = "movie-card";

        let watchDate = new Date(movie.date);
        let today = new Date();
        let yesterday = new Date();
        yesterday.setDate(today.getDate() - 1);

        let label = "";

        if (watchDate.toDateString() === today.toDateString()) {
            label = "Today";
        } else if (watchDate.toDateString() === yesterday.toDateString()) {
            label = "Yesterday";
        } else {
            label = watchDate.toLocaleDateString();
        }

        div.innerHTML = `
            <h3><i class="fa-solid fa-film"></i> ${movie.name}</h3>
            <p style="color:gray; font-size:13px;">
                <i class="fa-solid fa-clock"></i> Watched: ${label} at ${movie.time}
            </p>
        `;

        historyDiv.appendChild(div);
    });
}