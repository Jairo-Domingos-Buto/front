
import React from 'react';
import Sidebar from './Sidebar/Sidebar';
import Content from './Content/Content';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="flex">
      <Sidebar />
      <Content>
       
        <Outlet />
      </Content>
    </div>
  );
}
