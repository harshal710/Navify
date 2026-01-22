// import React from 'react'
// import MallNavigation from './components/MallNavigation'
// import MapEmbed from './components/MapEmbed '
// import MallNavigationWithRFID from './components/MallNavigationWithRFID'
// import Tabs from './components/Tabs'

// function App() {
//   return (
//     <>

//       {/* <MallNavigation/>
      
//        */}

//        <MapEmbed/>

//         {/* <MallNavigation/> */}

//         {/* <MallNavigationWithRFID/> */}

//         {/* <Tabs/> */}
//     </>
//   )
// }

// export default App





// import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Home from './components/Home';
import About from './components/About';
import ContactUs from './components/ContactUs';
import Mall from './components/Mall/Mall';
import LoginUser from './components/Login/LoginUser';
import SignupUser from './components/Signup/SignupUser';
import LoginAdmin from './components/Login/LoginAdmin';
import Admin from './components/Admin/Admin';
import LoginMall from './components/Login/LoginMall';
import SignupMall from './components/Signup/SignupMall';
// import { User } from 'lucide-react';
import User from './components/User/User';
// import './App.css';
import AddMall from './components/Admin/AddMall';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        
        <Route path="/" element={<LoginUser />} />
        <Route path="/login" element={<LoginUser />} />
        <Route path="/signup" element={<SignupUser />} />
        <Route path='/signupmall' element={<SignupMall/>}/>
        <Route path="/adminlogin" element={<LoginAdmin></LoginAdmin>} />
        <Route path="/admin" element={<Admin></Admin>} />
        <Route path='/loginmall' element={<LoginMall/>}/>
        <Route path='/user' element={<User/>} />
        <Route path='/add-mall' element={<AddMall/>} />
        <Route path='/mall' element={<Mall/>} />

        

        

        {/* Protected Routes with Header */}
        <Route element={<Header />}>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact-us" element={<ContactUs/>} />
          {/* <Route index element={<Home />} />  */}
        </Route>
      </Routes>
    </Router>
  );
};


export default App;
