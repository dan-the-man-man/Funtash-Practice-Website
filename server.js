import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

const db = new pg.Pool({
    user: "postgres",
    host: "localhost",
    database: "funtash_projects",
    password: "123456",
    port: 5432
})
db.connect(); 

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

app.get("/dashboard/projects", async (req, res) => {
    try {
        const result = await db.query(
            "SELECT * FROM funtash_projects ORDER BY id"
        );
        res.render("dashboard-projects.ejs", {
            projects: result.rows
        });
    }
    catch (err) {
        console.error(err);
        res.status(500).send("Database Error");
    }
});

app.post("/projects", async (req, res) => {
    const projectName = req.body.name;
    const projectDescription = req.body.description;
    const projectStatus = req.body.status;
    const projectProgress = req.body.progress;
    try {
        await db.query(
            `INSERT INTO funtash_projects (name, description, status, progress, created, edited)
            VALUES ($1, $2, $3, $4, CURRENT_DATE, CURRENT_DATE)`,
            [projectName, projectDescription, projectStatus, projectProgress]
        )
        res.redirect("/dashboard/projects")
    }
    catch (err){
        console.error(err);
        res.status(500).send("Database Error")
    }
})

app.post("/projects/:id", async (req, res) => {
    const oldId = Number(req.params.id);
    try {
        await db.query(
            `UPDATE funtash_projects
             SET name = $1,
                 description = $2,
                 status = $3,
                 progress = $4,
                 edited = CURRENT_DATE
             WHERE id = $5`,
            [
                req.body.name,
                req.body.description,
                req.body.status,
                req.body.progress,
                oldId
            ]
        );
        res.redirect("/dashboard/projects");
    }
    catch (err) {
        console.error(err);
        res.status(500).send("Database Error");
    }
});

app.post("/projects/:id/delete", async (req, res) => {
    const delId = Number(req.params.id);
    try {
        await db.query(
            `DELETE FROM funtash_projects 
            WHERE id = $1`,
            [delId]
        );
        res.redirect("/dashboard/projects");
    }
    catch (err) {
        console.error(err);
        res.status(500).send("Database Error");
    }
});


