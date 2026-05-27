import { useState, useEffect } from 'react';

export const useBarBalance = () => {
    const [view, setView] = useState<'weekly' | 'monthly' | 'yearly'>('weekly');
    const [baseDate, setBaseDate] = useState(new Date());
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // 1. Creamos el controlador para esta petición específica
        const controller = new AbortController();
        const signal = controller.signal;

        const fetchData = async () => {
            setLoading(true);
            try {
                const formattedDate = baseDate.toISOString().split('T')[0];

                // 2. Pasamos la señal al fetch
                const response = await fetch(
                    `http://localhost:8081/spendings/spendingResumePerPeriod?date=${formattedDate}&period=${view}`,
                    { signal }
                );

                if (!response.ok) throw new Error('Error en la respuesta');

                const result = await response.json();

                const chartData = result.map((item: any) => ({
                    name: item.name,
                    Gastado: item.spent,
                    Presupuesto: item.budget || 0,
                    isCurrent: new Date(item.date).toDateString() === new Date().toDateString()
                }));

                setData(chartData);
            } catch (error: any) {
                // 3. Ignoramos el error si fue causado por nosotros al abortar
                if (error.name === 'AbortError') {
                    console.log('Petición previa cancelada');
                } else {
                    console.error("Error al obtener datos:", error);
                }
            } finally {
                // Solo quitamos el loading si la petición no fue abortada
                if (!signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        // 4. FUNCIÓN DE LIMPIEZA (Cleanup)
        // React ejecuta esto antes de volver a disparar el useEffect o al desmontar
        return () => {
            controller.abort();
        };
    }, [view, baseDate]);

    return { view, setView, baseDate, setBaseDate, data, loading };
};