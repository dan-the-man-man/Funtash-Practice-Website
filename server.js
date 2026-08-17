import express from "express";

const app = express();
const port = 3000;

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
    res.render("dashboard-projects.ejs");
})

app.get("/dashboard/account", (req, res) => {
    res.render("dashboard-account.ejs");
})

