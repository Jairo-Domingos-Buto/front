
import { useLocation } from 'react-router-dom';
import { Bell, Search, Sun } from 'lucide-react';

function Content({children}) {
  const location = useLocation();

  // Define títulos baseados na rota atual
  const pageTitles = {
    '/': 'Dashboard',
    '/schools': 'Escolas',
    '/courses': 'Cursos',
    '/posts': 'Posts',
    '/users': 'Usuários',
    '/sugestoes': 'Sugestões',
    '/monitoramento': 'Monitoramento',
    '/suport': 'Suporte',
    '/settings': 'Configurações',
  };

  // Obtém o título correspondente à rota
  const currentTitle = pageTitles[location.pathname] || 'Página';

  return (
    <div className="w-full min-h-screen bg-white pt-4 flex justify-center">
      <div className="w-[80%]">
        <header className="flex justify-between items-center p-3 border-b border-gray-300">
          {/* Título dinâmico */}
          <div className="flex flex-col items-center w-40">
            <h2 className="text-[18px] text-[#3C444E] font-medium">
              {currentTitle}
            </h2>
            <p className="text-[13px] text-gray-500">Painel Administrativo</p>
          </div>

          {/* Pesquisa e ícones */}
          <div className="flex items-center">
            <div className="flex items-center bg-[#F8F8F9] rounded-sm">
              <Search className="ml-2 text-gray-500" size={18} />
              <input
                type="search"
                placeholder="Pesquisar"
                className="bg-[#F8F8F9] outline-none text-sm p-2 w-120 rounded-r-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-5">
            <Sun size={20} className="cursor-pointer text-gray-600" />
            <div className="relative cursor-pointer">
              <Bell size={22} className="text-gray-600" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-white text-[10px] rounded-full flex items-center justify-center">
                4
              </span>
            </div>
            <div className="w-10 h-10 bg-blue-400 rounded-full cursor-pointer"></div>
          </div>
        </header>

        <main className="mt-4 rounded-lg p-4 h-[calc(100vh-120px)]">
        {children}
        </main>
      </div>
    </div>
  );
}

export default Content;
