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

// All WEB PAGE GETS:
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

app.get("/dashboard/account", (req, res) => {
    res.render("dashboard-account.ejs");
})
// WEB PAGE GET FINISHED

let projects = [
    {
        id: 1,
        name: "Website Redesign",
        description: "Company Website Redesign",
        status: "Completed",
        progress: 100,
        created: "8/12/2026",
    }
];

app.get("/dashboard/projects", (req, res) => {
    res.render("dashboard-projects.ejs", {
        projects
    });
})

app.post("/projects", (req, res) => {
    let newProject = {
        id: projects.length + 1,
        name: req.body.name,
        description: req.body.description,
        status: req.body.status,
        progress: req.body.progress,
        created: new Date().toLocaleDateString()
    }
    projects.push(newProject);
    res.redirect("/dashboard/projects")
})

app.post("/projects/:id", (req, res) => {
    let oldId = Number(req.params.id);
    let newProject = {
        id: oldId,
        name: req.body.name,
        description: req.body.description,
        status: req.body.status,
        progress: req.body.progress,
        created: new Date().toLocaleDateString()
    }
    const index = projects.findIndex(project => project.id === oldId);
    if (index !== -1) { projects[index] = newProject; }
    res.redirect("/dashboard/projects")
})

app.post("/projects/:id/delete", (req, res) => {
    let delId = Number(req.params.id);
    projects = projects.filter(project => project.id !== delId)
    res.redirect("/dashboard/projects")
})


