import { useState } from 'react'
import './App.css'

const WHATSAPP_NUMBER = '5519995581605'
const WHATSAPP_MESSAGE =
  'Olá! Vim pelo site da ARTCOR e gostaria de agendar um serviço.'

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`

function App() {
  const [position, setPosition] = useState(50)

  return (
    <main className="app">

      {/* HERO */}
      <section className="hero">
        <header className="hero-header">
          <div className="logo">ARTCOR</div>

          <nav>
            <a href="#servicos">Serviços</a>
            <a href="#resultados">Resultados</a>
            <a href="#contato">Contato</a>
          </nav>
        </header>

        <div className="hero-content">
          <p className="hero-eyebrow">ESTÉTICA AUTOMOTIVA</p>

          <h1>
            SEU CARRO.
            <br />
            <span>OUTRO NÍVEL.</span>
          </h1>

          <p className="hero-description">
            Detalhamento, cuidado e acabamento para transformar a experiência
            de dirigir seu carro.
          </p>

          <div className="contact-actions">
            <a
              href={WHATSAPP_URL}
              className="contact-button"
              target="_blank"
              rel="noreferrer"
            >
              AGENDAR SERVIÇO
            </a>
          </div>

        </div>

        <div className="hero-scroll">
          <span>SCROLL</span>
          <span className="hero-line">↓</span>
        </div>
      </section>

      {/* RESULTADOS */}
      <section className="results" id="resultados">

        <div className="results-heading">
          <p className="results-eyebrow">RESULTADOS REAIS</p>

          <h2>
            NÃO ACREDITE
            <br />
            <span>NA GENTE.</span>
          </h2>

          <p className="results-description">
            Veja a transformação. Cada detalhe faz diferença.
          </p>
        </div>

        <div className="before-after">

          <div className="before-after-image after-image">
            <div className="image-label">DEPOIS</div>
          </div>

          <div
            className="before-after-image before-image"
            style={{ width: `${position}%` }}
          >
            <div className="image-label">ANTES</div>
          </div>

          <div
            className="slider-line"
            style={{ left: `${position}%` }}
          >
            <div className="slider-button">
              ↔
            </div>
          </div>

          <input
            className="slider-input"
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            aria-label="Comparar antes e depois"
          />

        </div>

      </section>

      {/* SERVIÇOS */}
      <section className="services" id="servicos">

        <div className="services-heading">
          <p className="services-eyebrow">O QUE FAZEMOS</p>

          <h2>
            CUIDADO
            <br />
            <span>EM CADA DETALHE.</span>
          </h2>
        </div>

        <div className="services-list">

          <article className="service-item">
            <span className="service-number">01</span>

            <div className="service-content">
              <h3>DETALHAMENTO AUTOMOTIVO</h3>
              <p>
                Limpeza profunda e tratamento minucioso para devolver
                aparência, cuidado e acabamento ao veículo.
              </p>
            </div>

            <span className="service-arrow">↗</span>
          </article>

          <article className="service-item">
            <span className="service-number">02</span>

            <div className="service-content">
              <h3>POLIMENTO E RESTAURAÇÃO</h3>
              <p>
                Correção de imperfeições, recuperação do brilho e valorização
                da pintura.
              </p>
            </div>

            <span className="service-arrow">↗</span>
          </article>

          <article className="service-item">
            <span className="service-number">03</span>

            <div className="service-content">
              <h3>PROTEÇÃO DA PINTURA</h3>
              <p>
                Tratamentos para preservar o acabamento e proteger a pintura
                por mais tempo.
              </p>
            </div>

            <span className="service-arrow">↗</span>
          </article>

          <article className="service-item">
            <span className="service-number">04</span>

            <div className="service-content">
              <h3>HIGIENIZAÇÃO INTERNA</h3>
              <p>
                Limpeza detalhada do interior para recuperar conforto,
                aparência e sensação de veículo bem cuidado.
              </p>
            </div>

            <span className="service-arrow">↗</span>
          </article>

        </div>

      </section>

      {/* PROCESSO */}
      <section className="process" id="processo">

        <div className="process-heading">
          <p className="process-eyebrow">NOSSO PROCESSO</p>

          <h2>
            DO PRIMEIRO CONTATO
            <br />
            <span>AO RESULTADO FINAL.</span>
          </h2>
        </div>

        <div className="process-list">

          <article className="process-item">
            <span className="process-number">01</span>

            <div className="process-content">
              <h3>AVALIAÇÃO</h3>
              <p>
                Entendemos o estado do veículo e identificamos o tratamento
                mais adequado para cada necessidade.
              </p>
            </div>
          </article>

          <article className="process-item">
            <span className="process-number">02</span>

            <div className="process-content">
              <h3>PREPARAÇÃO</h3>
              <p>
                Cada etapa é preparada com atenção para garantir segurança,
                precisão e qualidade no resultado.
              </p>
            </div>
          </article>

          <article className="process-item">
            <span className="process-number">03</span>

            <div className="process-content">
              <h3>DETALHAMENTO</h3>
              <p>
                Executamos o serviço com cuidado técnico, respeitando cada
                superfície e cada detalhe do veículo.
              </p>
            </div>
          </article>

          <article className="process-item">
            <span className="process-number">04</span>

            <div className="process-content">
              <h3>ENTREGA</h3>
              <p>
                O veículo é revisado antes da entrega para que o resultado
                esteja à altura do cuidado aplicado em cada etapa.
              </p>
            </div>
          </article>

        </div>

      </section>

      {/* CONTATO */}
      <section className="contact" id="contato">
        <div className="contact-content">

          <p className="contact-eyebrow">VAMOS CONVERSAR</p>

          <h2>
            SEU CARRO
            <br />
            <span>MERECE MAIS.</span>
          </h2>

          <p className="contact-description">
            Agende seu serviço e descubra o que podemos fazer pelo seu veículo.
          </p>

          <div className="contact-actions hero-actions">
            <a
              href={WHATSAPP_URL}
              className="contact-button"
              target="_blank"
              rel="noreferrer"
            >
              AGENDAR SERVIÇO
            </a>
          </div>

        </div>

        <div className="contact-info">
          <div>
            <span>LOCALIZAÇÃO</span>
            <p>Rua Itatiba, 678 — Itacolomy</p>
            <p>Mogi Guaçu — SP</p>
          </div>

          <div>
            <span>ATENDIMENTO</span>
            <p>Segunda a sexta - 08:00 - 12:00 / 13:00 - 18:00</p>
            <p>Sábado - 08:00 - 12:00</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-main">
          <div className="footer-brand">
            ARTCOR
          </div>

          <div className="footer-links">
            <a href="#servicos">Serviços</a>
            <a href="#resultados">Resultados</a>
            <a href="#contato">Contato</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ARTCOR. Todos os direitos reservados.</span>

          <a
            href="https://vetor256.com"
            target="_blank"
            rel="noreferrer"
          >
            Site desenvolvido por <strong>Vetor256</strong> ↗
          </a>
        </div>

      </footer>

    </main>
  )
}

export default App
