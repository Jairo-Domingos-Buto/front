import { BookOpen, School, TrendingUp, Users } from 'lucide-react';
import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Registre os componentes do Chart.js (faça isso uma vez no app)
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const dataCards = [
    {
      title: 'Total de Estudantes',
      value: '2,847',
      change: '+12%',
      icon: Users,
      color: 'text-blue-400',
      changeColor: 'text-blue-400 text-[14px]',
    },
    {
      title: 'Escolas Registradas',
      value: '156',
      change: '+8%',
      icon: School,
      color: 'text-orange-400',
      changeColor: 'text-orange-400 text-[14px]',
    },
    {
      title: 'Cursos Disponíveis',
      value: '423',
      change: '+15%',
      icon: BookOpen,
      color: 'text-yellow-400',
      changeColor: 'text-yellow-400 text-[14px]',
    },
    {
      title: 'Taxa de Aprovação',
      value: '87.3%',
      change: '+3.2%',
      icon: TrendingUp,
      color: 'text-green-400',
      changeColor: 'text-green-400 text-[14px]',
    },
  ];

  // Dados para o gráfico de acessos
  const chartData = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr','Mai'], // Meses
    datasets: [
      {
        
        label: 'Acessos',
        data: [1000, 1200, 1100, 1300,500], // Valores fictícios de acessos
        borderColor: 'rgb(59, 130, 246)', // Azul para a linha
        backgroundColor: 'rgba(59, 130, 246, 0.1)', // Fundo leve
        tension: 0.3, // Curva suave
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Acessos nos Últimos 4 Meses',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div>
      {/* Header cards */}
      <div className="flex gap-5 justify-center">
        {/* Cards */}
        {dataCards.map((item, index) => {
          const Icon = item.icon;
          return (
            <article
              key={index}
              className="w-[310px] h-[170px] border border-gray-300 rounded-2xl"
            >
              {/* header */}
              <div className="w-full h-[70px] rounded-t-2xl flex p-5 gap-9 items-center justify-center">
                <h2 className="text-center text-[16px]">{item.title}</h2>
                <span>
                  <Icon className={item.color} />
                </span>
              </div>
              <div className="flex flex-col items-center p-3 gap-2.5">
                <span className="w-full text-center text-2xl font-bold">
                  {item.value}
                </span>
                <div className="flex justify-between gap-5">
                  <span className={item.changeColor}>{item.change}</span>
                  <p className="text-[13px] text-center">
                    Em relação ao mês passado
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Gráfico de Acessos */}
      <div className="border mt-5 border-gray-300 h-150 p-6 rounded-2xl bg-white ">
        <Line data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}

export default Dashboard;
