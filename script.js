function openProject(project) {

    const links = {
        python: "python.html",
        powerbi: "powerbi.html",
        marketing: "marketing.html",
        tesis: "tesis.html",
        cv: "cv.html"
    };

    window.location.href = links[project];
}