import { Link } from "react-router-dom";
import { useState } from 'react';
import './Slidebar.css';
import '../index.css';
import { Menu } from 'lucide-react';
import SlidebarElement from "../molecules/SlidebarElement";
import { LayoutDashboard, PlusCircle, Settings } from "lucide-react";

interface Props {
    isCollapsed: boolean;
    setIsCollapsed: (isCollapsed: boolean) => void;
}

const Slidebar = (props: Props) => {
    const listItems = [
        {
            to: "/",
            icon: <LayoutDashboard size={24} />,
            label: "Dashboard",
            onClick: () => { }
        },
        {
            to: "/pagos",
            icon: <PlusCircle size={24} />,
            label: "Añadir Pago",
            onClick: () => { }
        },
        {
            to: "/configuracion",
            icon: <Settings size={24} />,
            label: "Configuración",
            onClick: () => { }
        }
    ];
    // Slidebar.tsx
    return (
        /* Añadimos la clase dinámica aquí */
        <aside className={`sidebar neo-cap ${props.isCollapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-top">
                <button
                    className={`neo-btn-cap ${props.isCollapsed ? 'active' : ''}`}
                    onClick={() => props.setIsCollapsed(!props.isCollapsed)}
                    style={{ height: "40px", width: "40px", backgroundColor: "#eff3f8" }}
                >
                    <Menu color="black" size={24} />
                </button>
            </div>
            <nav>
                <ul>
                    {listItems.map((item, index) => (
                        <SlidebarElement
                            key={index}
                            {...item}
                            isCollapsed={props.isCollapsed}
                        />
                    ))}
                </ul>
            </nav>
        </aside>
    );
}

export default Slidebar;
