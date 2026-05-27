
import UseSpendingData from "../hooks/UseSpendingData";
import BalanceOverview from "../components/organisms/BalanceOverView";
import GraphicsSection from "../components/organisms/GraphicsSection";
import TransactionsList from "../components/organisms/TransactionsList";
import ButtonAdd from "../components/atoms/Buttons/ButtonAdd";
import Add from "../components/organisms/Add";
import './Home.css';
import { useState } from "react";


const Home = () => {
    
    const {
        spending, totalIncomes, totalSpendings,
        totalMissingSpendings, totalMissingIncomes,
        amountPerCategory, handleSuccess
    } = UseSpendingData();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleEditClick = () => {
        setIsModalOpen(true);
    };

    return (
        <div className="home-container">
            <BalanceOverview
                incomes={totalIncomes}
                spendings={totalSpendings}
                missingIncomes={totalMissingIncomes}
                missingSpendings={totalMissingSpendings}
            />

            <div className="vision">
                <GraphicsSection
                    amountPerCategory={amountPerCategory}
                />

                <TransactionsList
                    items={spending}
                    onSuccess={handleSuccess}
                    onEdit={handleEditClick}
                />
            </div>

            <div className='button-add'>
                <ButtonAdd onClick={() => setIsModalOpen(true)} />
            </div>

            <Add
                isOpen={isModalOpen}
                onSuccess={handleSuccess}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}

export default Home;