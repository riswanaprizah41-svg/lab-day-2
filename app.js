const express = require("express");

const aplikasi = express();

aplikasi.get("/", (request, response) => {
  response.send("Menampilkan Halaman Utama (Port 3000)");
});

aplikasi.get("/about", (request, response) => {
  response.send(" About   (Port 3000)");
});

aplikasi.get("/detail", (request, response) => {
  response.send("detail (Port 3000)");
});

aplikasi.listen(3000, () => {
  console.log("Server 1  di http://localhost:3000");
});

const halaman2 = express();

halaman2.get("/", (request, response) => {
  response.send(" main menu bang(Port 3001)");
});

halaman2.get("/utama", (request, response) => {
  response.send(" utama (Port 3001)");
});

halaman2.get("/apalah", (request, response) => {
  response.send(" Halaman apalaah (Port 3001)");
});

halaman2.listen(3001, () => {
  console.log("Server 2  di http://localhost:3001");
});
