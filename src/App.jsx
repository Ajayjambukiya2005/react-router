import React, { lazy } from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Navbar from "./Components/Navbar";
const Users = lazy(() => import ("./Pages/Users"))
const UserDetails = lazy(() => import ("./Pages/UserDetails"));
const Student = lazy(() => import("./Pages/Student"));
const Department = lazy(() => import("./Pages/Department"));
const Details = lazy(() => import("./Pages/Details"));
const Collage = lazy(() => import("./Pages/Collage"));
const Home = lazy(() => import("./Pages/Home"));
const About = lazy(() => import("./Pages/About"));
const Team = lazy(() => import("./Pages/Team"));
const Contact = lazy(() => import("./Pages/Contact"));
const PageNotFound = lazy(() => import("./Pages/PageNotFound"));

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Users" element={<Users/>} />
        <Route path="/Users/:id" element = {<UserDetails/>}/>

        <Route  path= {"USA"}>
        <Route path={"/USA/IN"}>
          <Route path="/USA/IN/About" element={<About />} />
          <Route path="/USA/IN/Team" element={<Team />} />
          <Route path="/USA/IN/Contact" element={<Contact />} />
        </Route>
        </Route>

        <Route path="/Collage" element={<Collage />}>
          <Route index element={<Student />} />
          <Route path="Department" element={<Department />} />
          <Route path="Details" element={<Details />} />
        </Route>

        <Route path="*" element={<PageNotFound />} />
        {/* <Route path=" *" element={<Navigate to="/" />} /> */}
      </Routes>
    </BrowserRouter>
  );
};
export default App;
