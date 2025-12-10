const express = require("express");
const mustacheExpress = require("mustache-express");
const mongoose = require("mongoose");
const path = require("path");

const mainController = require("./controllers/mainController");

mongoose.connect("mongodb://localhost:27017/photoalbum");

const app = express();
const port = 3000;

app.engine("mustache", mustacheExpress());
app.set("view engine", "mustache");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// routes
app.get("/", mainController.getIndex);
app.get("/about", mainController.getAbout);
app.get("/admin", mainController.adminPage);

// users
app.post("/users/add", mainController.addUser);
app.post("/users/clear", mainController.clearUsers);
app.post("/users/:id/delete", mainController.deleteUser);
app.get("/users/:id/edit", mainController.editUserForm);
app.post("/users/:id/edit", mainController.editUserSubmit);

// photos
app.post("/photos/add", mainController.addPhoto);
app.post("/photos/clear", mainController.clearPhotos);
app.post("/photos/:id/delete", mainController.deletePhoto);
app.get("/photos/:id/edit", mainController.editPhotoForm);
app.post("/photos/:id/edit", mainController.editPhotoSubmit);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
