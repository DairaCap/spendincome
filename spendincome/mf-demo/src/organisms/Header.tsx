import { Search, Bell } from 'lucide-react';

const Header = () => {
    return (
        <header className='header neo-cap'>
            <div className="header-left">
                <h1>Control de gastos</h1>
            </div>
            <div className="header-right">
                <div className="search-box">
                    <Search size={18} color="var(--accent-cyan)" />
                    <input type="text" placeholder="Buscar transacción..." />
                </div>

                <div className="user-actions">
                    <Bell size={20} />
                    <div className="user-avatar">D</div>
                </div>
            </div>
        </header>
    );
}

export default Header;