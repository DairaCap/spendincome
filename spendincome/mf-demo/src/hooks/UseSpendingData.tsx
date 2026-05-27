import { useEffect, useState } from "react";
import type SpendingInterface from "../interfaces/SpendingInterface";
import { FetchSpending, TotalSpendings, TotalMissingSpendings } from "../interfaces/SpendingInterface";
import { TotalIncomes, TotalMissingIncomes } from "../interfaces/IncomeInterface";

import { AmountPerCategory } from "../interfaces/CategoryInterface";


export const UseSpendingData = () => {
    const [spending, setSpending] = useState<SpendingInterface[]>([]);
    const [totalIncomes, setTotalIncomes] = useState<number>(0);
    const [totalSpendings, setTotalSpendings] = useState<number>(0);
    const [totalMissingSpendings, setTotalMissingSpendings] = useState<number>(0);
    const [totalMissingIncomes, setTotalMissingIncomes] = useState<number>(0);
    const [amountPerCategory, setAmountPerCategory] = useState<any[]>([]);
    const [refresh, setRefresh] = useState(false);

    const handleSuccess = () => setRefresh(!refresh);

    useEffect(() => {
        const fechaActual = new Date();
        
        FetchSpending().then(setSpending);
        TotalSpendings(fechaActual).then(setTotalSpendings);
        TotalIncomes(fechaActual).then(setTotalIncomes);
        TotalMissingSpendings(fechaActual).then(setTotalMissingSpendings);
        TotalMissingIncomes(fechaActual).then(setTotalMissingIncomes);
        AmountPerCategory(fechaActual, "monthly", "spending").then(setAmountPerCategory);
        
    }, [refresh]);

    return {
        spending,
        totalIncomes,
        totalSpendings,
        totalMissingSpendings,
        totalMissingIncomes,
        amountPerCategory,
        handleSuccess
    };
};
export default UseSpendingData;
