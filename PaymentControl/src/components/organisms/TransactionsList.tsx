import Spending from "../atoms/Spending";
import type SpendingInterface from "../../interfaces/SpendingInterface";
import "./TransactionsList.css";

interface TransactionsListProps {
    items: SpendingInterface[]; // En el futuro puedes añadir: incomes: IncomeInterface[]
    onSuccess: () => void;
    onEdit: (item: SpendingInterface) => void;
}

const TransactionsList = ({ items, onSuccess, onEdit }: TransactionsListProps) => {
    
    // Extraemos la función render de tu Principal.tsx
    const renderSpending = (item: SpendingInterface) => (
        <Spending
            id={Number(item.id)}
            key={item.id}
            name={item.name}
            description={item.description}
            mount={item.amount}
            category={item.category}
            onDeleted={onSuccess}
            onEdit={() => onEdit(item)}
        />
    );

    return (
        <div className="details-container">
            {/* Columna de Gastos */}
            <div className="spendings">
                {items.map(renderSpending)}
            </div>
            
            {/* Columna de Ingresos */}
            <div className="incomes">
                {/* Aquí en el futuro deberías mapear tus ingresos reales. 
                    Por ahora dejo items para mantener cómo lo tenías */}
                {items.map((item) => (
                    <Spending
                        id={Number(item.id)}
                        key={`inc-${item.id}`} // Modifiqué el key para que no choque con el de arriba
                        name={item.name}
                        description={item.description}
                        mount={item.amount}
                        category={item.category}
                        onDeleted={onSuccess}
                        onEdit={() => onEdit(item)}
                    />
                ))}
            </div>
        </div>
    );
};

export default TransactionsList;