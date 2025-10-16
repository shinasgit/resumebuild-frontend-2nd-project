import React from "react";
import "./Landingpg.css";
import { Box } from "@mui/material";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div>
      <section id="bg1">
        <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "30px",
          }}
        >
          <Box>
            <h1>Designed to get Hired</h1>
            <p>Your skills, your story ,your next job - all in </p>
            <Link to={"/resume"}>
              <Button variant="contained" sx={{ backgroundColor: "#4527a0" }}>
                Make your Resume
              </Button>
            </Link>
          </Box>
        </Stack>
      </section>

      <section>
        <h2 className="text-center my-4">Tools</h2>

        <Stack
          direction="row"
          spacing={3}
          sx={{ justifyContent: "center", alignItems: "center" }}
        >
          <Box>
            <h3>Resume</h3>
            <p>Create unlimited new Resumes and easily edit them afterwards.</p>

            <h3>Cover letters</h3>
            <p>Easily write professional cover letters. </p>

            <h3>Jobs</h3>
            <p>Automatically recieve new and relevant job postings.</p>

            <h3>Applications</h3>
            <p>
              Effortlessly manage and track your job applications in an
              organized manner.
            </p>
          </Box>

          <Box>
            <img
              src="https://resumegenius.com/wp-content/uploads/Unique-Modern-Resume-Template-Black-Hub.png"
              alt=""
              height={"400px"}
              width={"500px"}
            />
          </Box>
        </Stack>
      </section>

      <section id="bg2"></section>

      <section>
        <h2 className="text-center my-4">Testimonial</h2>
        <Stack
          direction="row"
          spacing={3}
          sx={{ justifyContent: "center", alignItems: "center" }}
        >
          <Box className="p-5">
            <h4>Trusted by professionals</h4>
            <p>At LiveCareer, we dont just help to create resumes.</p>
          </Box>
          <Box>
            <Stack
              direction="row"
              spacing={3}
              sx={{
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <img
                src="https://plus.unsplash.com/premium_photo-1689539137236-b68e436248de?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D"
                width={"100px"}
                alt=""
              />
              <img
                src="https://plus.unsplash.com/premium_photo-1689539137236-b68e436248de?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D"
                width={"100px"}
                alt=""
              />
              <img
                src="https://plus.unsplash.com/premium_photo-1689539137236-b68e436248de?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D"
                width={"100px"}
                alt=""
              />
              <img
                src="https://plus.unsplash.com/premium_photo-1689539137236-b68e436248de?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D"
                width={"100px"}
                alt=""
              />
            </Stack>
            <Stack
              direction="row"
              spacing={3}
              sx={{
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <img
                src="https://img.freepik.com/premium-photo/smiling-young-indian-man-grey-background_380164-213513.jpg?semt=ais_hybrid&w=740&q=80"
                width={"100px"}
                alt=""
              />
              <img
                src="https://img.freepik.com/premium-photo/smiling-young-indian-man-grey-background_380164-213513.jpg?semt=ais_hybrid&w=740&q=80"
                width={"100px"}
                alt=""
              />
              <img
                src="https://img.freepik.com/premium-photo/smiling-young-indian-man-grey-background_380164-213513.jpg?semt=ais_hybrid&w=740&q=80"
                width={"100px"}
                alt=""
              />
              <img
                src="https://img.freepik.com/premium-photo/smiling-young-indian-man-grey-background_380164-213513.jpg?semt=ais_hybrid&w=740&q=80"
                width={"100px"}
                alt=""
              />
            </Stack>

            <Stack
              direction="row"
              spacing={3}
              sx={{
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <img
                src="https://img.freepik.com/free-photo/positive-guy-with-african-hairstyle-dark-skin-wearing-elegant-white-shirt_273609-14032.jpg?semt=ais_hybrid&w=740&q=80"
                width={"100px"}
                alt=""
              />
              <img
                src="https://img.freepik.com/free-photo/positive-guy-with-african-hairstyle-dark-skin-wearing-elegant-white-shirt_273609-14032.jpg?semt=ais_hybrid&w=740&q=80"
                width={"100px"}
                alt=""
              />
              <img
                src="https://img.freepik.com/free-photo/positive-guy-with-african-hairstyle-dark-skin-wearing-elegant-white-shirt_273609-14032.jpg?semt=ais_hybrid&w=740&q=80"
                width={"100px"}
                alt=""
              />
              <img
                src="https://img.freepik.com/free-photo/positive-guy-with-african-hairstyle-dark-skin-wearing-elegant-white-shirt_273609-14032.jpg?semt=ais_hybrid&w=740&q=80"
                width={"100px"}
                alt=""
              />
            </Stack>

            <Stack
              direction="row"
              spacing={3}
              sx={{
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <img
                src="https://img.freepik.com/premium-photo/smiling-young-indian-man-grey-background_380164-213513.jpg?semt=ais_hybrid&w=740&q=80"
                width={"100px"}
                alt=""
              />
              <img
                src="https://img.freepik.com/premium-photo/smiling-young-indian-man-grey-background_380164-213513.jpg?semt=ais_hybrid&w=740&q=80"
                width={"100px"}
                alt=""
              />
              <img
                src="https://img.freepik.com/premium-photo/smiling-young-indian-man-grey-background_380164-213513.jpg?semt=ais_hybrid&w=740&q=80"
                width={"100px"}
                alt=""
              />
              <img
                src="https://img.freepik.com/premium-photo/smiling-young-indian-man-grey-background_380164-213513.jpg?semt=ais_hybrid&w=740&q=80"
                width={"100px"}
                alt=""
              />
            </Stack>
          </Box>
        </Stack>
      </section>
    </div>
  );
}

export default LandingPage;
