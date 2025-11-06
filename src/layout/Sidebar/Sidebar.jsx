import React from 'react';
import bukoondeIcon from '../../assets/icons/Exclude(1).svg';
import {
  LayoutDashboard,
  School,
  BookOpen,
  FileText,
  Users,
  Lightbulb,
  Monitor,
  MessageSquare,
  Settings,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

function Sidebar() {
  const menuList = [
    { id: 'Dashboard', label: 'dashboard', icon: LayoutDashboard, path: '/' },
    { id: 'Escolas', label: 'escolas', icon: School, path: 'schools' },
    { id: 'Cursos', label: 'cursos', icon: BookOpen, path: '/courses' },
    { id: 'Posts', label: 'posts', icon: FileText, path: '/Posts' },
    { id: 'Usuarios', label: 'usuarios', icon: Users, path: '/users' },
    { id: 'Sugestoes', label: 'sugestoes', icon: Lightbulb, path: '/sugestoes' },
    { id: 'Monitoramento', label: 'monitoramento', icon: Monitor, path: '/monitoramento' },
    { id: 'Suporte', label: 'suport', icon: MessageSquare, path: '/suport' },
    {id:'Configuracoes',label:'Configuracoes',icon:Settings,path:'/settings'}
  ];

  return (
    /* sidebar */
    <div className="border w-[300px] overflow-hidden border-gray-300 h-[100vh]">
      {/* header */}
      <div className="p-4 w-full flex items-center justify-start border-b border-gray-300">
        <section>
          <img className="" src={bukoondeIcon} alt="bukoondeIcon" />
        </section>
        <div>
          <h2 className="text-xl font-bold">Bukoonde</h2>
          <p className="text-sm">Admin Panel</p>
        </div>
      </div>
      {/* menu */}
      <nav className="p-1.5">
        <ul>
          {menuList.map((item) => {
            const Icone = item.icon;
            return (
              <li
                key={item.path}
                className=" hover:bg-gray-300 rounded-2xl  mt-2" // Aplica a classe de hover aqui
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex gap-3 items-center justify-start font-bold p-3 ${
                      isActive
                        ? 'bg-blue-100 text-blue-600 rounded-2xl'
                        : 'text-gray-700'
                    }`
                  }
                >
                  <Icone className="w-5" />{' '}
                  {/* Remove a classe `text-gray-700` fixa */}
                  {item.id}
                </NavLink>
              </li>
            );
        })}
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;
