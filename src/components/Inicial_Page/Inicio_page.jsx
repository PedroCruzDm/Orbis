import Header_Inicial from '../Header/Header';
import './Css/Inicio.css';
import React from 'react';

export const InicioPage = () => {
    return(
        <div className="inicio-container">
            <Header_Inicial />
            
            {/* Hero Section - Discord Style */}
            <section className="hero-section">
                <div className="hero-container">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            IMAGINE UM LUGAR...
                        </h1>
                        <p className="hero-description">
                            ...onde você pode criar rotinas flexíveis que realmente funcionam. 
                            Onde seu bem-estar vem primeiro, e onde o progresso constante 
                            supera a perfeição impossível. Bem-vindo ao <strong>Orbis</strong>.
                        </p>
                        <div className="hero-buttons">
                            <a href="/dashboard" className="btn-download">
                                🚀 Abrir Orbis no seu navegador
                            </a>
                            <a href="/sobre" className="btn-learn-more">
                                Saiba mais sobre o Orbis
                            </a>
                        </div>
                    </div>
                    <div className="hero-image">
                        <div className="floating-elements">
                            <div className="element sleep">
                                <div className="icon">🌙</div>
                                <span>Sono Inteligente</span>
                            </div>
                            <div className="element focus">
                                <div className="icon">🎯</div>
                                <span>Foco Total</span>
                            </div>
                            <div className="element adaptive">
                                <div className="icon">⚡</div>
                                <span>Adaptável</span>
                            </div>
                            <div className="element progress">
                                <div className="icon">📈</div>
                                <span>Progresso Real</span>
                            </div>
                        </div>
                        <div className="orbis-visual">
                            <div className="orbital-demo">
                                <div className="orbit-ring"></div>
                                <div className="center-planet">🌌</div>
                                <div className="satellite">🛰️</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section - Discord Cards Style */}
            <section className="features-section">
                <div className="feature-card large">
                    <div className="feature-content">
                        <h2>Crie rotinas que se adaptam à sua vida</h2>
                        <p>
                            Orbis entende que a vida real tem imprevistos. Nossa agenda inteligente 
                            e blocos de foco flexíveis se ajustam ao seu dia, não o contrário. 
                            Mantenha o momentum sem a pressão de um planejamento rígido.
                        </p>
                    </div>
                    <div className="feature-visual">
                        <div className="calendar-preview">
                            <div className="calendar-header">📅 Sua Agenda</div>
                            <div className="calendar-events">
                                <div className="event work">💼 Reunião - 14h</div>
                                <div className="event focus">🎯 Foco - 15h30</div>
                                <div className="event flexible">⚡ Tempo Livre - 17h</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="feature-card large reverse">
                    <div className="feature-visual">
                        <div className="sleep-preview">
                            <div className="sleep-circle">
                                <div className="sleep-quality">82%</div>
                                <div className="sleep-label">Qualidade</div>
                            </div>
                            <div className="sleep-cycles">
                                <div className="cycle">🌙 Ciclo 1</div>
                                <div className="cycle">🌙 Ciclo 2</div>
                                <div className="cycle active">🌙 Ciclo 3</div>
                            </div>
                        </div>
                    </div>
                    <div className="feature-content">
                        <h2>Desperte revigorado com gestão inteligente do sono</h2>
                        <p>
                            Monitore seus ciclos naturais de 90 minutos e desperte no momento ideal. 
                            Nosso alarme inteligente garante que você acorde descansado, 
                            não no meio de um sono profundo.
                        </p>
                    </div>
                </div>

                <div className="feature-card large">
                    <div className="feature-content">
                        <h2>Foco profundo quando você mais precisa</h2>
                        <p>
                            Sessões de foco baseadas na técnica Pomodoro, mas adaptadas ao seu ritmo. 
                            Elimine distrações, maximize sua concentração e veja sua produtividade 
                            crescer de forma sustentável.
                        </p>
                    </div>
                    <div className="feature-visual">
                        <div className="focus-timer">
                            <div className="timer-circle">
                                <div className="timer-progress"></div>
                                <div className="timer-text">
                                    <div className="time">25:00</div>
                                    <div className="mode">Foco</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="feature-card large reverse">
                    <div className="feature-visual">
                        <div className="dashboard-preview">
                            <div className="dashboard-header">📊 Resumo Semanal</div>
                            <div className="stats-overview">
                                <div className="stat-item">
                                    <div className="stat-circle productivity">
                                        <span className="stat-value">87%</span>
                                        <span className="stat-label">Produtividade</span>
                                    </div>
                                </div>
                                <div className="weekly-metrics">
                                    <div className="metric">
                                        <span className="metric-icon">🎯</span>
                                        <div className="metric-info">
                                            <span className="metric-value">6h</span>
                                            <span className="metric-name">Foco Total</span>
                                        </div>
                                    </div>
                                    <div className="metric">
                                        <span className="metric-icon">🌙</span>
                                        <div className="metric-info">
                                            <span className="metric-value">7.2h</span>
                                            <span className="metric-name">Sono Médio</span>
                                        </div>
                                    </div>
                                    <div className="metric">
                                        <span className="metric-icon">🔥</span>
                                        <div className="metric-info">
                                            <span className="metric-value">12 dias</span>
                                            <span className="metric-name">Sequência</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="feature-content">
                        <h2>Acompanhe seu progresso com insights personalizados</h2>
                        <p>
                            Visualize sua evolução através de relatórios semanais inteligentes. 
                            Entenda seus padrões, identifique oportunidades de melhoria e 
                            celebre suas conquistas com métricas que realmente importam.
                        </p>
                    </div>
                </div>
            </section>

                <section className="philosophy-section">
                    <div className="philosophy-content">
                        <h2>Nossa Filosofia</h2>
                        <p className="philosophy-text">
                            "Orbis se ajusta a você, não o contrário. Priorizamos o progresso constante 
                            sobre a perfeição inatingível."
                        </p>
                        <div className="cta-buttons">
                            <button className="btn-primary">Começar Agora</button>
                            <button className="btn-secondary">Saiba Mais</button>
                        </div>
                    </div>
                </section>
            
        </div>
    )
}