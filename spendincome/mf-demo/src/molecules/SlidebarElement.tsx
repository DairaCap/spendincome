import { Link, useLocation } from "react-router-dom";
import './SlidebarElement.css';

interface Props {
    to: string;
    icon: React.ReactNode;
    label: string;
    onClick?: () => void; // Lo hacemos opcional por si solo es un link
    isCollapsed: boolean;
}

const SlidebarElement = ({ to, icon, label, onClick, isCollapsed }: Props) => {
    const location = useLocation();

    // Verificamos si la ruta actual coincide con el destino del link
    const isActive = location.pathname === to;

    return (
        /* 1. Usamos isActive para el estilo neumórfico.
           2. Usamos isCollapsed solo para ayudar al CSS si fuera necesario, 
              aunque lo ideal es que la clase 'collapsed' esté en el <aside> padre.
        */
        <li className={`sidebar-item ${isActive ? 'active' : ' neo-cap'} `}>
            <Link to={to} className="sidebar-link" onClick={onClick}>
                <div className="icon-wrapper">
                    {icon}
                </div>
                <span className="label-text">
                    {label}
                </span>
            </Link>
        </li>
    );
};

export default SlidebarElement;