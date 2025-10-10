import './Css/header.css'

const Header_Inicial = () => {
    return(
        <header className='header-inicial'>
            <div className='header-container'>
                <div className='header-brand'>
                    <div className='logo-container'>
                        <div className='logo-icon'>🌌</div>
                        <h1 className='brand-title'>Orbis</h1>
                    </div>
                    <span className='brand-subtitle'>Ferramenta de Adaptação e Bem-estar</span>
                </div>
                
                <nav className='header-nav'>
                    <ul className='nav-list'>
                        <li className='nav-item'>
                            <a href="/sobre" className='nav-link'>Sobre</a>
                        </li>
                    </ul>
                </nav>
                
                <div className='header-actions'>
                    <a href="/dashboard">
                        <button className='btn-header-login'>
                            Entrar
                        </button>
                    </a>
                    <a href="/dashboard">
                        <button className='btn-header-cadastro'>
                            Começar Agora
                        </button>
                    </a>
                </div>
            </div>
        </header>
    )
}

export default Header_Inicial;