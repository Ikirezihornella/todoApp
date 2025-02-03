import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App"
import About from "./about"
import Home from "./home"
// import Regist from "./regist"
// import NotFound from "./NotFound"
// import Name from "./Name"



function Routing(){
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={ <App/> } />
            <Route path="/About" element={ <About/> } /> 
            <Route path="/Home" element={ <Home/> } />
            {/* <Route path="/Regist" element={ <Regist/> } />
            <Route path="/Name" element={ <Name/> } />
            <Route path="*" element={ <NotFound/> } />  */}
        </Routes>
       </BrowserRouter>
   )
}
 export default Routing;