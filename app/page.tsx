export const dynamic = "force-static";

const mediaAssets = {
  img_1: {
    type: "image",
    src: "/images/img_1.png",
    alt: "Tela inicial do app FastLap",
  },
  img_2: {
    type: "image",
    src: "/images/img_2.png",
    alt: "Tela de rotas do app FastLap",
  },
  img_3: {
    type: "image",
    src: "/images/img_3.png",
    alt: "Tela de perfil do app FastLap",
  },
  img_4: {
    type: "image",
    src: "/images/img_4.png",
    alt: "Interface do jogo FastLap",
  },
  img_5: {
    type: "image",
    src: "/images/img_5.png",
    alt: "Tela de resultados do jogo FastLap",
  },
  img_6: {
    type: "image",
    src: "/images/img_6.png",
    alt: "Imagem da galeria FastLap",
  },
  video_1: {
    type: "video",
    src: "/videos/video_1.mp4",
    poster: "/images/img_4.png",
    alt: "Gameplay do jogo FastLap",
  },
} as const;

type MediaKey = keyof typeof mediaAssets;

const appScreens: Array<{
  label: MediaKey;
  title: string;
  eyebrow: string;
  tone: string;
}> = [
  {
    label: "img_1",
    title: "Página Home",
    eyebrow: "Resumo do dia",
    tone: "sunrise",
  },
  {
    label: "img_2",
    title: "Página de rotas",
    eyebrow: "Mapa e entregas",
    tone: "clear",
  },
  {
    label: "img_3",
    title: "Perfil do usuário",
    eyebrow: "Dados e configurações",
    tone: "ember",
  },
];

const gameShots: Array<{
  label: MediaKey;
  title: string;
  eyebrow: string;
  type: "image" | "video";
}> = [
  {
    label: "video_1",
    title: "Gameplay",
    eyebrow: "Corrida urbana",
    type: "video",
  },
  {
    label: "img_4",
    title: "Tela inicial do jogo (WIP)",
    eyebrow: "Menu",
    type: "image",
  },
  {
    label: "img_5",
    title: "Estatísticas da corrida",
    eyebrow: "Tela de Resultados",
    type: "image",
  },
];

const gallery: MediaKey[] = ["img_1", "img_2", "img_3", "img_6"];

function MediaAsset({
  label,
  controls = false,
}: {
  label: MediaKey;
  controls?: boolean;
}) {
  const asset = mediaAssets[label];

  if (asset.type === "video") {
    return (
      <div className="media-slot media-slot-video">
        <video
          aria-label={asset.alt}
          autoPlay={!controls}
          controls={controls}
          loop
          muted
          playsInline
          poster={asset.poster}
          suppressHydrationWarning
        >
          <source src={asset.src} type="video/mp4" />
        </video>
      </div>
    );
  }

  return (
    <div className="media-slot">
      <img src={asset.src} alt={asset.alt} />
    </div>
  );
}

function PhoneMock({
  label,
  title,
  eyebrow,
  tone,
}: {
  label: MediaKey;
  title: string;
  eyebrow: string;
  tone: string;
}) {
  return (
    <article className={`phone-shot phone-shot-${tone}`}>
      <div className="phone-frame" aria-label={`${title}: ${label}`}>
        <div className="phone-speaker" />
        <div className="phone-screen">
          <MediaAsset label={label} />
        </div>
      </div>
      <div>
        <p>{eyebrow}</p>
        <h3>{title}</h3>
      </div>
    </article>
  );
}

function GameCard({
  label,
  title,
  eyebrow,
  type,
}: {
  label: MediaKey;
  title: string;
  eyebrow: string;
  type: string;
}) {
  return (
    <article className="game-card">
      <MediaAsset label={label} controls={type === "video"} />
      <div>
        <p>{eyebrow}</p>
        <h3>{title}</h3>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero" id="topo">
        <div className="hero-media" aria-hidden="true">
          <div className="hero-phone hero-phone-one">
            <MediaAsset label="img_1" />
          </div>
          <div className="hero-phone hero-phone-two">
            <MediaAsset label="img_2" />
          </div>
          <div className="hero-wide">
            <MediaAsset label="video_1" />
          </div>
        </div>

        <nav className="nav" aria-label="Principal">
          <a className="brand" href="#topo" aria-label="FastLap">
            <span>Fast</span>
            <strong>Lap</strong>
          </a>
          <div className="nav-links">
            <a href="#app">App</a>
            <a href="#jogo">Jogo</a>
            <a href="#galeria">Galeria</a>
          </div>
        </nav>

        <div className="hero-content">
          <p className="eyebrow">App mobile + jogo</p>
          <h1>FastLap</h1>
          <p className="hero-copy">
            Uma vitrine limpa para o app mobile e o jogo FastLap, com gradientes
            laranja e espaços prontos para as futuras capturas.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#app">
              Ver app
            </a>
            <a className="button button-secondary" href="#jogo">
              Ver jogo
            </a>
          </div>
        </div>
      </section>

      <section className="sample-strip" aria-label="Amostras FastLap">
        <div className="sample-item">
          <span>01</span>
          <strong>App mobile</strong>
          <p>rotas, entregas e desempenho diário</p>
        </div>
        <div className="sample-item">
          <span>02</span>
          <strong>Jogo</strong>
          <p>corridas rápidas, pistas e pontuação</p>
        </div>
        <div className="sample-item">
          <span>03</span>
          <strong>Mídia</strong>
          <p>imagens do app</p>
        </div>
      </section>

      <section className="section app-section" id="app">
        <div className="section-heading">
          <h2 className="section-title">App FastLap</h2>
          <p className="section-subtitle">App mobile de rotas.</p>
        </div>
        <div className="phone-grid">
          {appScreens.map((screen) => (
            <PhoneMock key={screen.label} {...screen} />
          ))}
        </div>
      </section>

      <section className="section game-section" id="jogo">
        <div className="section-heading">
          <h2 className="section-title">Fastlap: o jogo</h2>
          <p className="section-subtitle">Corridas rápidas, desafios e resultados.</p>
        </div>
        <div className="game-layout">
          <article className="feature-panel">
            <MediaAsset label="video_1" controls />
            <div className="feature-copy">
              <p className="feature-eyebrow">
                Player andando pelo mapa e cumprindo objetivos
              </p>
              <h3>Gameplay</h3>
            </div>
          </article>
          <div className="game-stack">
            {gameShots.slice(1).map((shot) => (
              <GameCard key={shot.label} {...shot} />
            ))}
          </div>
        </div>
      </section>

      <section className="section gallery-section" id="galeria">
        <div className="section-heading">
          <h2 className="section-title">Galeria de imagens</h2>
        </div>
        <div className="gallery-grid">
          {gallery.map((item) => (
            <div className="gallery-tile" key={item}>
              <MediaAsset label={item} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
