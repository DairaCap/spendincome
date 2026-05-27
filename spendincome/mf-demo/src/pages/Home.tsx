import "./Home.css"
import PieSpendings from "../graphics/PieSpendings";
import { ArrowUp } from "lucide-react";
import UseSpendingData from "../hooks/UseSpendingData";
const Home = () => {
    const {
        spending, totalIncomes, totalSpendings,
        totalMissingSpendings, totalMissingIncomes,
        amountPerCategory, handleSuccess
    } = UseSpendingData();
    debugger;

    return (
        <div className="home-container">
            <div className="stats-container">
                <div className="balance-container">
                    <div className="neo-cap">

                        <PieSpendings
                            totalIncomes={totalIncomes}
                            totalSpendings={totalSpendings}
                            icon={<ArrowUp />}
                        />
                    </div>
                    <div className="neo-cap">
                        <h1>Ingresos</h1>
                    </div>
                    <div className="neo-cap">
                        <h1>Gastos</h1>
                    </div>
                </div>
                <div className="graphic-container neo-cap">

                </div>
            </div>

            <div className="neo-cap">
                <h1>Gastos</h1>
            </div>
        </div>
    );
};

export default Home;