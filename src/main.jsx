
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const API = "https://rickandmortyapi.com/api";

const traducoes = {
    Alive: "Vivo",
    Dead: "Morto",
    unknown: "Desconhecido",
    Male: "Masculino",
    Female: "Feminino",
    Genderless: "Sem gênero",
    Human: "Humano",
    Alien: "Alienígena"
};

function traduzir(valor) {
    return traducoes[valor] || valor || "Não informado";
}

function Personagem({ personagem }) {
    return (
        <article className="card">
            <img
                src={personagem.image}
                alt={personagem.name}
                loading="lazy"
            />

            <div className="card-content">
                <h2>{personagem.name}</h2>

                <div className="status">
                    <span
                        className={`indicator ${personagem.status.toLowerCase()}`}
                    ></span>
                    {traduzir(personagem.status)}
                </div>

                <p>
                    <strong>Espécie:</strong> {traduzir(personagem.species)}
                </p>

                <p>
                    <strong>Gênero:</strong> {traduzir(personagem.gender)}
                </p>

                <p>
                    <strong>Origem:</strong> {traduzir(personagem.origin?.name)}
                </p>

                <p>
                    <strong>Localização atual:</strong>{" "}
                    {traduzir(personagem.location?.name)}
                </p>
            </div>
        </article>
    );
}

function Episodio({ episodio }) {
    const temporada = Number(episodio.episode.slice(1, 3));
    const numero = Number(episodio.episode.slice(4));

    return (
        <article className="card episode-card">
            <div className="episode-code">
                {episodio.episode}
            </div>

            <div className="card-content">
                <h2>{episodio.name}</h2>

                <p>
                    <strong>Data de exibição:</strong> {episodio.air_date}
                </p>

                <p>
                    <strong>Temporada:</strong> {temporada}
                </p>

                <p>
                    <strong>Episódio:</strong> {numero}
                </p>
            </div>
        </article>
    );
}

function App() {
    const [tela, setTela] = useState("character");
    const [dados, setDados] = useState([]);
    const [info, setInfo] = useState(null);
    const [pagina, setPagina] = useState(1);
    const [busca, setBusca] = useState("");
    const [filtro, setFiltro] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [tentativa, setTentativa] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function carregarDados() {
            setCarregando(true);
            setErro("");
            setDados([]);
            setInfo(null);

            try {
                const parametros = new URLSearchParams({
                    page: String(pagina)
                });

                if (busca.trim()) {
                    parametros.set("name", busca.trim());
                }

                if (filtro.trim()) {
                    parametros.set(
                        tela === "character" ? "status" : "episode",
                        filtro.trim()
                    );
                }

                const resposta = await fetch(
                    `${API}/${tela}?${parametros}`,
                    { signal: controller.signal }
                );

                if (resposta.status === 404) {
                    setDados([]);
                    setInfo(null);
                    return;
                }

                if (!resposta.ok) {
                    throw new Error(`Erro HTTP ${resposta.status}`);
                }

                const resultado = await resposta.json();

                if (!controller.signal.aborted) {
                    setDados(resultado.results);
                    setInfo(resultado.info);
                }
            } catch (error) {
                if (error.name !== "AbortError") {
                    setErro(
                        "Não foi possível consultar a API. Verifique sua conexão e tente novamente."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setCarregando(false);
                }
            }
        }

        carregarDados();

        return () => controller.abort();

    }, [tela, pagina, busca, filtro, tentativa]);

    function mudarTela(novaTela) {
        setTela(novaTela);
        setPagina(1);
        setBusca("");
        setFiltro("");
    }

    function limparFiltros() {
        setBusca("");
        setFiltro("");
        setPagina(1);
    }

    return (
        <>
            <header>
                <div className="logo">
                    RICK <span>&</span> MORTY
                    <small>DASHBOARD</small>
                </div>

                <nav aria-label="Navegação principal">
                    <button
                        className={tela === "character" ? "active" : ""}
                        aria-pressed={tela === "character"}
                        onClick={() => mudarTela("character")}
                    >
                        Personagens
                    </button>

                    <button
                        className={tela === "episode" ? "active" : ""}
                        aria-pressed={tela === "episode"}
                        onClick={() => mudarTela("episode")}
                    >
                        Episódios
                    </button>
                </nav>
            </header>

            <main>
                <section className="hero">
                    <span className="subtitle">
                        EXPLORE O MULTIVERSO
                    </span>

                    <h1>
                        {tela === "character" ? "Personagens" : "Episódios"}
                    </h1>

                    <p>
                        Descubra o universo de Rick and Morty
                        através de dados da API oficial.
                    </p>
                </section>

                <section className="filters">
                    <label>
                        Buscar por nome
                        <input
                            type="search"
                            placeholder="Digite um nome..."
                            value={busca}
                            onChange={(e) => {
                                setBusca(e.target.value);
                                setPagina(1);
                            }}
                        />
                    </label>

                    {tela === "character" ? (
                        <label>
                            Status
                            <select
                                value={filtro}
                                onChange={(e) => {
                                    setFiltro(e.target.value);
                                    setPagina(1);
                                }}
                            >
                                <option value="">Todos</option>
                                <option value="alive">Vivo</option>
                                <option value="dead">Morto</option>
                                <option value="unknown">Desconhecido</option>
                            </select>
                        </label>
                    ) : (
                        <label>
                            Código do episódio
                            <input
                                type="text"
                                placeholder="Ex.: S01E01"
                                value={filtro}
                                onChange={(e) => {
                                    setFiltro(e.target.value);
                                    setPagina(1);
                                }}
                            />
                        </label>
                    )}

                    <button onClick={limparFiltros}>
                        Limpar filtros
                    </button>
                </section>

                <div aria-live="polite">
                    {carregando && (
                        <div className="message">
                            <div className="spinner"></div>
                            <p>Carregando dados da API...</p>
                        </div>
                    )}

                    {!carregando && erro && (
                        <div className="message error">
                            <p>{erro}</p>
                            <button onClick={() => setTentativa(t => t + 1)}>
                                Tentar novamente
                            </button>
                        </div>
                    )}

                    {!carregando && !erro && dados.length === 0 && (
                        <div className="message">
                            Nenhum resultado encontrado.
                            Tente alterar os filtros.
                        </div>
                    )}
                </div>

                {!carregando && !erro && dados.length > 0 && (
                    <>
                        <p className="results">
                            {info?.count} resultados encontrados
                        </p>

                        <section className="grid">
                            {dados.map((item) =>
                                tela === "character" ? (
                                    <Personagem
                                        key={item.id}
                                        personagem={item}
                                    />
                                ) : (
                                    <Episodio
                                        key={item.id}
                                        episodio={item}
                                    />
                                )
                            )}
                        </section>

                        <section className="pagination">
                            <button
                                disabled={!info?.prev}
                                onClick={() => setPagina(p => p - 1)}
                            >
                                Anterior
                            </button>

                            <span>
                                Página {pagina} de {info?.pages}
                            </span>

                            <button
                                disabled={!info?.next}
                                onClick={() => setPagina(p => p + 1)}
                            >
                                Próxima
                            </button>
                        </section>
                    </>
                )}
            </main>

            <footer>
                <p>Rick and Morty Dashboard</p>
                <p>Desenvolvido por Guilherme Barbosa Arcanjo da Silva</p>
                <a
                    href="https://rickandmortyapi.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Rick and Morty API
                </a>
            </footer>
        </>
    );
}

createRoot(document.getElementById("root")).render(<App />);
