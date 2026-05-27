import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import UserInfo from "./components/UserInfo";



export default function App(){

    return(

        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <nav style={{ marginBottom: "20px" }}>

                <Link to="/">Home</Link> |{" "}
                <Link to="/ex1">Ex1</Link> |{" "}
               
            </nav>

            <Routes>

                <Route path="/" element={ <Home />} />
                <Route path="/ex1" element={ <UserInfo />} />
                
            </Routes>


        </div>
    );



}