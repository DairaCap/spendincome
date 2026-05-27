import { useState } from 'react';
import Slidebar from '../organisms/Slidebar';
import clsx from 'clsx';
// IMPORTANTE: Asegúrate de que esta ruta sea correcta
import './MainLayout.css';
import Header from '../organisms/Header';

const MainLayout = (props: any) => {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <div className='main-layout'>
            <div className={clsx(
                'app-container',
                'neo-cap',
                { 'collapsed': isCollapsed }
            )}>
                <Header />

                {/* ¡AQUÍ ESTABA EL ERROR! Ya quitamos el div de main-layout */}

                {/* 2. LA SIDEBAR */}
                <Slidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

                {/* 3. EL CONTENIDO PRINCIPAL */}
                <main className="main-content">
                    {props.children}
                </main>

            </div>
        </div>
    );
}

export default MainLayout;