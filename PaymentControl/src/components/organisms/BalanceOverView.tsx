import PieSpendings from './graphics/PieSpendings';
import { ArrowUp } from 'lucide-react';
import './BalanceOverview.css';

interface BalanceOverviewProps {
    incomes: number;
    spendings: number;
    missingIncomes: number;
    missingSpendings: number;
}

const BalanceOverview = ({ incomes, spendings, missingIncomes, missingSpendings }: BalanceOverviewProps) => {
    return (
        <div className="global">
            
            <div className="general">
                <div className="general-text">
                    <p>Balance</p>
                    <p className="general-detail-text">${spendings} / ${incomes}</p>
                </div>
                <div className="pie-container">
                    <PieSpendings
                        totalIncomes={incomes}
                        totalSpendings={spendings}
                        icon={<ArrowUp />} 
                    />
                </div>
            </div>

            {/* Tarjeta 2: Ingresos */}
            <div className="general">
                <div className="general-text">
                    <p>Ingresos</p>
                    <p className="general-detail-text">${incomes} / ${incomes + missingIncomes}</p>
                </div>
                <div className="pie-container">
                    <PieSpendings
                        totalIncomes={incomes + missingIncomes}
                        totalSpendings={missingIncomes}
                        icon={<ArrowUp />} 
                    />
                </div>
            </div>

            {/* Tarjeta 3: Gastos */}
            <div className="general">
                <div className="general-text">
                    <p>Gastos</p>
                    <p className="general-detail-text">${spendings} / ${spendings + missingSpendings}</p>
                </div>
                <div className="pie-container">
                    <PieSpendings
                        totalIncomes={spendings + missingSpendings}
                        totalSpendings={missingSpendings}
                        icon={<ArrowUp />} 
                    />
                </div>
            </div>

        </div>
    );
};

export default BalanceOverview;