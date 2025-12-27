import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Menu from './components/Menu';
import History from './components/History';
import Contact from './components/Contact';
import AnnouncementPopup from './components/AnnouncementPopup';

function App() {
    return (
        <Layout>
            <AnnouncementPopup />
            <Hero />
            <Menu />
            <History />
            <Contact />
        </Layout>
    );
}

export default App;
