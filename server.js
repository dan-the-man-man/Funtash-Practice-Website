import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));
app.use(express.static("assets"));

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

app.get("/", (req, res) => {
    res.render("home.ejs");
})

app.get("/pricing", (req, res) => {
    res.render("pricing.ejs");
})

app.get("/more/about", (req, res) => {
    res.render("more-about.ejs");
})

app.get("/more/contact", (req, res) => {
    res.render("more-contact.ejs");
})

app.get("/more/settings", (req, res) => {
    res.render("more-settings.ejs");
})

app.get("/dashboard/overview", (req, res) => {
    res.render("dashboard-overview.ejs");
})

app.get("/dashboard/analytics", (req, res) => {
    res.render("dashboard-analytics.ejs");
})

app.get("/dashboard/projects", (req, res) => {
    res.render("dashboard-projects.ejs", {
        projects
    });
})

app.get("/dashboard/account", (req, res) => {
    res.render("dashboard-account.ejs");
})

let projects = [];

app.post("/projects", (req, res) => {

    const newProject = {
        id: projects.length
            ? Math.max(...projects.map(project => project.id)) + 1
            : 1,

        name: req.body.name,
        description: req.body.description,
        status: req.body.status,
        progress: Number(req.body.progress),
        created: new Date().toLocaleDateString()
    };

    projects.push(newProject);

    res.redirect("/dashboard/projects");
});

app.post("/projects/:id", (req, res) => {

    const id = Number(req.params.id);

    const project = projects.find(project => project.id === id);

    if (!project) {
        return res.status(404).send("Project not found");
    }

    project.name = req.body.name;
    project.description = req.body.description;
    project.status = req.body.status;
    project.progress = Number(req.body.progress);

    res.redirect("/dashboard/projects");
});

app.post("/projects/:id/delete", (req, res) => {

    const id = Number(req.params.id);

    projects = projects.filter(project => project.id !== id);

    res.redirect("/dashboard/projects");
});