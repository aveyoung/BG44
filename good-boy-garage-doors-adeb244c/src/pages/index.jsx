import Layout from "./Layout.jsx";

import Home from "./Home";

import Services from "./Services";

import About from "./About";

import Contact from "./Contact";

import Locations from "./Locations";

import RepairService from "./RepairService";

import OpenerService from "./OpenerService";

import InstallationService from "./InstallationService";

import Admin from "./Admin";

import Blog from "./Blog";

import BlogPost from "./BlogPost";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Home: Home,
    
    Services: Services,
    
    About: About,
    
    Contact: Contact,
    
    Locations: Locations,
    
    RepairService: RepairService,
    
    OpenerService: OpenerService,
    
    InstallationService: InstallationService,
    
    Admin: Admin,
    
    Blog: Blog,
    
    BlogPost: BlogPost,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Home />} />
                
                
                <Route path="/Home" element={<Home />} />
                
                <Route path="/Services" element={<Services />} />
                
                <Route path="/About" element={<About />} />
                
                <Route path="/Contact" element={<Contact />} />
                
                <Route path="/Locations" element={<Locations />} />
                
                <Route path="/RepairService" element={<RepairService />} />
                
                <Route path="/OpenerService" element={<OpenerService />} />
                
                <Route path="/InstallationService" element={<InstallationService />} />
                
                <Route path="/Admin" element={<Admin />} />
                
                <Route path="/Blog" element={<Blog />} />
                
                <Route path="/BlogPost" element={<BlogPost />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}