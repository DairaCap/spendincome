import { useBarBalance } from '../../../hooks/useBarBalance';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './BarBalance.css';

const BarBalance = () => {
    const { view, setView, baseDate, setBaseDate, data, loading } = useBarBalance();

    const handleNavigate = (direction: 'prev' | 'next') => {
        const newDate = new Date(baseDate);
        const step = direction === 'prev' ? -1 : 1;
        if (view === 'weekly') newDate.setDate(baseDate.getDate() + (step * 7));
        else if (view === 'monthly') newDate.setMonth(baseDate.getMonth() + step);
        else newDate.setFullYear(baseDate.getFullYear() + step);
        setBaseDate(newDate);
    };

    return (
        <div className="bar-balance-container">
            <div className="bar-header">
                <div className="filter-buttons">
                    <button className={view === 'weekly' ? 'active' : ''} onClick={() => setView('weekly')}>Días</button>
                    <button className={view === 'monthly' ? 'active' : ''} onClick={() => setView('monthly')}>Meses</button>
                    <button className={view === 'yearly' ? 'active' : ''} onClick={() => setView('yearly')}>Años</button>
                </div>

                <div className="nav-controls">
                    <button onClick={() => handleNavigate('prev')}><ChevronLeft size={18} /></button>
                    <span className="current-range-label">{baseDate.toLocaleDateString()}</span>
                    <button onClick={() => handleNavigate('next')}><ChevronRight size={18} /></button>
                </div>
            </div>

            <div className="chart-content" style={{ opacity: loading ? 0.5 : 1 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#444" />
                        <XAxis dataKey="name" fontSize={10} />
                        <YAxis fontSize={10} />
                        <Tooltip />
                        <Bar dataKey="Presupuesto" fill="rgba(80, 80, 80, 0.3)" />
                        <Bar dataKey="Gastado">
                            {data.map((entry: any, index: number) => (
                                <Cell key={`cell-${index}`} fill={entry.Gastado > entry.Presupuesto ? '#ff4d4d' : '#000000'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};


export default BarBalance;