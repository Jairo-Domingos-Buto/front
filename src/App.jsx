import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout'; // Sidebar + Content wrapper
import Dashboard from './pages/Dashbaord';
import Schools from './pages/Schools';
import Courses from './pages/Courses';
import Posts from './pages/Posts';
import Users from './pages/Users';
import Sugestoes from './pages/Sugestoes';
import Monitoramento from './pages/Monitoramento';
import Suport from './pages/Suport';
import Settings from './pages/Settings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="schools" element={<Schools />} />
        <Route path="courses" element={<Courses />} />
        <Route path="posts" element={<Posts />} />
        <Route path="users" element={<Users />} />
        <Route path="sugestoes" element={<Sugestoes />} />
        <Route path="monitoramento" element={<Monitoramento />} />
        <Route path="suport" element={<Suport />} />
        <Route path="settings" element={<Settings />} />




      </Route>
      {/* rota 404 */}
    </Routes>
  );
}

export default App;
