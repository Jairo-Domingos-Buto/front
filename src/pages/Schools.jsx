import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import SchoolModal from '../components/SchoolModal'; // ajuste caminho se necessário

function Schools() {
  const [modalOpen, setModalOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [schools, setSchools] = useState([
    // exemplos iniciais
    {
      id: 1,
      name: 'Escola A',
      level: 'Superior',
      phone: '+244 923 111 222',
      address: 'Luanda',
    },
    {
      id: 2,
      name: 'Escola B',
      level: 'Secundário',
      phone: '+244 923 222 333',
      address: 'Benguela',
    },
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return schools.filter((s) => {
      const matchQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q) ||
        s.phone.includes(q);
      const matchLevel = !levelFilter || s.level === levelFilter;
      return matchQ && matchLevel;
    });
  }, [schools, query, levelFilter]);

  const handleAdd = (form) => {
    const next = {
      id: Date.now(),
      name: form.name,
      level: form.academicLevel || form.type || '—',
      phone: form.primaryPhone || '—',
      address: form.address || '—',
    };
    setSchools((prev) => [next, ...prev]);
  };

  return (
    <div>
      {/* header  */}
      <div className="w-full rounded-2xl border border-gray-300 min-h-22  flex flex-col items-center p-4 gap-4">
        <span>
          <h2 className="text-2xl font-bold">Gerenciar Escolas</h2>
        </span>

        <div className="flex items-center justify-between w-full">
          {/* inputs */}
          <div className="flex items-center  gap-3">
            <section className="flex items-center border border-gray-200 rounded-xl">
              <div className="flex items-center rounded-sm">
                <Search className="ml-2 text-gray-500" size={18} />
                <input
                  type="search"
                  placeholder="Pesquisar"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className=" outline-none text-sm p-2.5 w-90 rounded-r-sm"
                />
              </div>
            </section>

            <div>
              <select
                className=" w-40 p-2.5 border border-gray-200 rounded-xl "
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
              >
                <option value="">Todos os Niveis</option>
                <option value="Superior">Superior</option>
                <option value="Secundário">Secundário</option>
                <option value="Técnico">Técnico</option>
              </select>
            </div>
          </div>

          {/* btn */}
          <button
            onClick={() => setModalOpen(true)}
            className="bg-[#61A6FA] text-sm text-white p-3 rounded-2xl "
          >
            Adicionar uma Escola
          </button>
        </div>
      </div>

      {/* table */}
      <div className="mt-6 bg-white rounded-lg border-gray-200 border overflow-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr className='text-gray-500 text-sm'>
              <th className="text-left px-4 py-3">Nome Da Escola </th>
              <th className="text-left px-4 py-3">Endereço</th>
              <th className="text-left px-4 py-3">Contacto Principal</th>
              <th className="text-left px-4 py-3">Nivel</th>
              <th className="text-left px-4 py-3">Acoes</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="p-4 text-center text-sm text-gray-500"
                >
                  Nenhuma escola encontrada.
                </td>
              </tr>
            ) : (
              filtered.map((s) => (
                <tr key={s.id} className="border-t border-gray-200 hover:bg-gray-100">
                  <td className="px-4 py-3">{s.name}</td>
                  <td className="px-4 py-3">{s.level}</td>
                  <td className="px-4 py-3">{s.phone}</td>
                  <td className="px-4 py-3">{s.address}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <SchoolModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSubmit={handleAdd}
      />
    </div>
  );
}

export default Schools;
