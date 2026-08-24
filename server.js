import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import bcrypt from "bcrypt";
import session from "express-session";
import passport from "passport";
import { Strategy } from "passport-local";

const app = express();
const port = 3000;

// Database Connection
const db = new pg.Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});
db.connect();

app.use(session({
    secret: "this-key",
    resave: false,
    saveUninitialized: true
}))

app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());
app.use(passport.session());

// To change the dropdown menu in the navbar.
app.use((req, res, next) => {
    res.locals.user = req.user;
    res.locals.isAuthenticated = req.isAuthenticated();
    next();
});

app.use(express.static("public"));
app.use(express.static("assets"));

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

// RENDERING WEB PAGES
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

app.get("/more/auth", (req, res) => {
    res.render("more-auth.ejs");
})

// BLOCKING DASHBOARD WITHOUT AUTH
function requireAuth(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    res.redirect("/more/auth");
}

app.use("/dashboard", requireAuth);

app.get("/dashboard/overview", (req, res) => {
    res.render("dashboard-overview.ejs");
})

app.get("/dashboard/analytics", (req, res) => {
    res.render("dashboard-analytics.ejs");
})

app.get("/dashboard/account", (req, res) => {
    res.render("dashboard-account.ejs");
})

// AUTHENTICATION
app.post("/register", async (req, res) => {
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;
    try {
        const hash = await bcrypt.hash(password, 10);
        await db.query(
            "INSERT INTO funtash_logins (name, email, password) VALUES ($1, $2, $3)",
            [name, email, hash]
        );
        res.redirect("/dashboard/overview");
    }
    catch (err) {
        console.error(err);
        res.status(500).send("Database Error");
    }
});
app.post("/login", passport.authenticate("local", {
    successRedirect: "/dashboard/overview",
    failureRedirect: "/more/auth"
}))
passport.use(new Strategy( {usernameField: "email" }, async function verify(email, password, cb) {
    try {
        const result = await db.query(
            "SELECT * FROM funtash_logins WHERE email = $1",
            [email]
        );
        if (result.rows.length === 0) {
            return cb(null, false);
        }
        const user = result.rows[0];
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return cb(null, false);
        }
        return cb(null, user);
    } catch (err) {
        return cb(err);
    }
}));
passport.serializeUser((user, cb) => {
    cb(null, user.id);
});
passport.deserializeUser(async (id, cb) => {
    try {
        const result = await db.query(
            "SELECT * FROM funtash_logins WHERE id = $1",
            [id]
        );
        cb(null, result.rows[0]);
    }
    catch (err) {
        cb(err);
    }
});
app.post("/logout", (req, res) => {
    req.logout((err) => {
        if (err) {
            return res.status(500).send("Logout Error");
        }

        res.redirect("/more/auth");
    });
});
// PROJECT CRUD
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


