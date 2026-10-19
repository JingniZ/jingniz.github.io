const research = [
  {
    number: "01",
    status: "Under review at Research Policy",
    title:
      "Driving Innovation: The Policy Tools Powering Electric Vehicle Technological Inventions",
    authors: "with David Popp",
    summary:
      "Examines how fuel-economy standards, consumer incentives, adoption targets, and public R&D shape firm-level EV and battery innovation across 19 countries.",
    detail:
      "Electric vehicles (EVs) are crucial for cutting transportation emissions, yet the policy drivers of EV innovation remain underexplored. This study analyzes firm-level panel data on EV and battery patents, covering more than 4,000 firms across 19 countries from 2010 to 2021, to assess how these policy tools and their interactions in different time horizons influence innovative activity. We test the effects of individual policy instruments that either raise demand for EVs or support the development of EV technologies. Stringent fuel-economy standards, financial incentives, adoption targets, and public R&D investments each significantly increase patenting in EV and battery technologies. Moreover, long-term EV targets amplify the innovative impact of public R&D and standards while diminishing the marginal effect of short-term price signals. The results suggest that governments can accelerate clean automotive innovation by combining long-term adoption commitments with sustained R&D investment or strong performance standards, and by managing these instruments as a coordinated policy portfolio rather than as separate tools. The study contributes cross-country, firm-level evidence that links policy design to the direction of clean technology innovation.",
    links: [
      { label: "NBER Working Paper", href: "https://www.nber.org/papers/w34763" },
      {
        label: "CESifo Working Paper",
        href: "https://www.ifo.de/DocDL/cesifo1_wp12421.pdf",
      },
    ],
  },
  {
    number: "02",
    status: "Working paper",
    title:
      "Electric Vehicle Road-Use Tax Design and the Fiscal Sustainability of Electrification",
    authors: "",
    summary:
      "Develops a state-level benchmark for EV road-use charges that connects recurring road-service expenditure to the inherited role of motor-fuel taxation.",
    detail:
      "Electric vehicles (EVs) use public roads without paying state motor-fuel taxes through gasoline purchases, but roads still need maintenance and operation. This paper asks how states can establish a fiscal benchmark for a mileage charge when electrification weakens the tax base that has long supported highway finance. I develop a state-specific service-finance benchmark that links the rate to two observed features of each state: recurring expenditure on road maintenance, operations, pavement preservation, and bridge rehabilitation and replacement per mile traveled, and the share of highway receipts historically supplied by state motor-fuel taxes. From a pay-per-use perspective, the benchmark applies the historical financing share to selected recurring road costs rather than replacing all motor-fuel-tax receipts. Using a balanced panel of all 50 states from 2016 through 2024, I estimate an average benchmark of 0.705 real 2020 cents per mile. The calibration results reveal that state averages range from 0.102 cents in New Jersey to 2.454 cents in West Virginia. This variation shows that a uniform national rate would overlook substantial differences in states’ road costs and revenue choices. Additional regression analyses find that persistent truck concentration and poor bridge condition have positive relationships with recurring spending per mile, while federal aid corresponds with less reliance on state motor-fuel taxes. The model sequence also provides some evidence that states with greater EV travel exposure rely less on motor-fuel taxes, although this relationship weakens after road-use and alternative financing conditions enter. EV adoption therefore remains central to the design problem because it shifts travel beyond the decreasing gasoline-tax base, and states’ road-service costs still rely on that base. For practitioners, the benchmark provides a transparent reference that states can implement through multiyear cost averaging and scheduled updates rather than annual statutory rate changes.",
    links: [],
  },
  {
    number: "03",
    status: "Working paper",
    title:
      "From Repeated Interaction to Program Delivery: Relational Governance in Quasi-Market Implementation",
    authors: "with Yiying Chen",
    summary:
      "Studies when relational governance improves policy achievement in public programs delivered through third-party organizations.",
    detail:
      "How do relationships with market intermediaries shape program delivery when government neither contracts with nor directly controls the organizations responsible for implementation? Existing research largely examines contemporaneous relational conditions within public contracts. We instead theorize accumulated relational experience as an informal governance resource in regulatory and certification-based programs. Repeated agency-intermediary exchange should improve delivery by developing program-specific knowledge, mutual expectations, and communication routines, with greater benefits when formal governance is least able to address implementation demands. We test this argument using an installer-quarter panel of 890 firms participating in New York State solar incentive programs from 2000 to 2025 and a shift-share instrumental-variable design. Accumulated agency-specific experience increases subsequent program-supported capacity; the effect is stronger when projects require more sustained coordination, provider markets are more concentrated, and intermediaries serve more disadvantaged communities. The findings extend relational governance beyond contracting, demonstrate the importance of measuring relationships cumulatively, and identify when accumulated relationships make a larger contribution to third-party implementation.",
    links: [],
  },
  {
    number: "04",
    status: "Working paper",
    title:
      "Electric Vehicle Adoption and State Gasoline Tax Revenue in the United States",
    authors: "with Pengju Zhang",
    summary: "",
    detail: "",
    links: [],
  },
  {
    number: "05",
    status: "Working paper",
    title:
      "Does Public Research Support Integrate Knowledge? Evidence from Electric Vehicle Innovation",
    authors: "",
    summary:
      "Examines whether government-supported EV inventions integrate knowledge across firms and technological fields and contribute to subsequent innovation.",
    detail: "",
    links: [],
  },
];

const teaching = [
  {
    term: "Summer 2026 · Summer 2024",
    course: "Public Administration and Democracy",
    role: "Discussion-section instructor",
    description:
      "Led daily sections using simulations and structured activities to support inclusive participation and applied understanding.",
  },
  {
    term: "Fall 2026 · Fall 2024",
    course: "Economics for Public Decisions",
    role: "Teaching assistant · Guest lecturer",
    description:
      "Supporting course instruction and student learning in public-sector economic analysis, including an independent guest lecture on environmental externalities.",
  },
  {
    term: "Spring 2026",
    course: "Economics for Policy Analysis",
    level: "Undergraduate",
    role: "Teaching assistant · Guest lecturer",
    description:
      "Delivered undergraduate lectures on price floors and price ceilings and supported student learning in applied microeconomics.",
  },
  {
    term: "Spring 2025",
    course: "Environmental Economics",
    role: "Teaching assistant · Guest lecturer",
    description:
      "Designed and delivered an independent guest lecture on command-and-control environmental policies.",
  },
  {
    term: "Fall 2024",
    course: "Fundamentals of Policy Analysis",
    role: "Teaching assistant · Guest lecturer",
    description:
      "Delivered an independent guest lecture on environmental externalities in policy analysis.",
  },
  {
    term: "Fall 2023",
    course: "International Management and Leadership",
    role: "Teaching assistant · Guest lecturer",
    description:
      "Designed and delivered an independent guest lecture on organizational budgeting.",
  },
];

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Jingni Zhang, home">
          <img
            className="wordmark-photo"
            src="/jingni-zhang-portrait.jpg"
            alt=""
            aria-hidden="true"
          />
          <span>Jingni Zhang</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#research">Research</a>
          <a href="#teaching">Teaching</a>
          <a
            className="nav-cv"
            href="/jingni-zhang-cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            CV
          </a>
        </nav>
      </header>

      <div id="main-content">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Energy Policy · Clean Technology · Financial Management · Service Delivery</p>
            <h1>
              Policy shapes technology.
              <span>Technology reshapes institutions.</span>
            </h1>
            <p className="hero-intro">
              I am a Ph.D. candidate at Syracuse University studying how
              governments encourage clean-technology innovation and redesign
              institutions to maintain their capacity to deliver public services.
            </p>
            <div className="hero-actions">

              <a
                className="button button-secondary"
                href="mailto:jzhan354@syr.edu"
                aria-label="Email Jingni Zhang"
              >
                jzhan354@syr.edu
              </a>

              <a
                className="button button-secondary"
                href="https://www.linkedin.com/in/jingnizhang/"
                target="_blank"
                rel="noreferrer"
                aria-label="View Jingni Zhang on LinkedIn"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <aside className="hero-card" aria-label="Research profile">
            <img
              className="hero-portrait"
              src="/jingni-zhang-portrait.jpg"
              alt="Portrait of Jingni Zhang"
            />
            <div className="hero-card-caption">
              <div className="hero-card-copy">
                <p>Ph.D. in Public Administration &amp; International Affairs</p>
                <strong>Maxwell School, Syracuse University</strong>
              </div>
              <div className="hero-card-meta">
                <span>Syracuse, New York</span>
                <span>2026–27 Job Market</span>
              </div>
            </div>
          </aside>
        </section>

        <section className="about section-shell" id="about">
          <div className="section-kicker">About</div>
          <div className="about-grid">
            <h2>I study the policy architecture behind technological change.</h2>
            <div className="about-copy">
              <p>
                My research sits at the intersection of environmental policy,
                technological innovation, public finance, and policy management.
                Electric vehicles provide a central case: governments must support
                innovation and adoption while also updating their institutional design
                for fiscal sustainability and service capacity.
              </p>
              <p>
                Across my projects, I combine policy theory with quantitative analysis
                to study how policy portfolios shape invention, how knowledge moves
                across innovation networks, and how public institutions respond when
                emerging technologies grow rapidly.
              </p>
              <div className="interest-list" aria-label="Research interests">
                <span>Energy Policy</span>
                <span>Technology &amp; Innovation</span>
                <span>Electric Vehicles</span>
                <span>Tax Design</span>
                <span>Financial Management</span>
                <span>Service Delivery</span>
              </div>
            </div>
          </div>
        </section>

        <section className="research section-shell" id="research">
          <div className="section-heading">
            <div>
              <div className="section-kicker">Working papers</div>
              <h2>Work on innovation, institutions, and implementation</h2>
            </div>
            <a
              className="text-link"
              href="https://scholar.google.com/citations?hl=en&user=c15b4VgAAAAJ"
              target="_blank"
              rel="noreferrer"
            >
              Google Scholar ↗
            </a>
          </div>

          <div className="research-list">
            {research.map((paper) => (
              <article className="paper" key={paper.number}>
                <div className="paper-number">{paper.number}</div>
                <div className="paper-body">
                  <p className="paper-status">{paper.status}</p>
                  <h3>{paper.title}</h3>
                  {paper.authors ? <p className="paper-authors">{paper.authors}</p> : null}
                  {paper.summary ? <p className="paper-summary">{paper.summary}</p> : null}
                  {paper.detail ? (
                    <details>
                      <summary>Abstract</summary>
                      <p>{paper.detail}</p>
                    </details>
                  ) : null}
                  {paper.links.length ? (
                    <div className="paper-links">
                      {paper.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-band" aria-labelledby="projects-title">
          <div className="section-shell projects-inner">
            <div>
              <h2 id="projects-title">Work in progress</h2>
            </div>
            <div className="project-cards">
              <article>
                <span>EV charging infrastructure</span>
                <h3>Weighing Costs and Benefits: How Local Governments Revise Zoning Regulations for Electric Vehicle Charging Infrastructure</h3>
              </article>
              <article>
                <span>Policy learning and diffusion</span>
                <h3>Policy Learning under Fire: The Diffusion of Wildfire-Mitigation Policies among California Public Utilities</h3>
              </article>
            </div>
          </div>
        </section>

        <section className="teaching section-shell" id="teaching">
          <div className="section-heading teaching-heading">
            <div>
              <div className="section-kicker">Teaching</div>
              <h2>Active, applied learning for public affairs</h2>
            </div>
            <p>
              I build inclusive classrooms where students draw on their varied backgrounds
              and experiences to apply policy concepts, examine competing values, and test
              ideas through structured activities.
            </p>
          </div>
          <div className="teaching-grid">
            {teaching.map((item) => (
              <article className="teaching-card" key={`${item.term}-${item.course}`}>
                <div className="teaching-card-topline">
                  <p className="teaching-term">{item.term}</p>
                  {item.level ? <span className="teaching-level">{item.level}</span> : null}
                </div>
                <h3>{item.course}</h3>
                <p className="teaching-role">{item.role}</p>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="recognition" aria-label="Selected recognition">
          <div className="recognition-number">2025</div>
          <div>
            <p>Selected recognition</p>
            <h2>Best Poster Award</h2>
            <span>Association for Budgeting &amp; Financial Management Annual Conference</span>
          </div>
        </section>

        <footer className="footer">
          <div>
            <p className="section-kicker light-kicker">Let&apos;s connect</p>
            <h2>Interested in clean-technology policy and public finance?</h2>
          </div>
          <div className="footer-links">
            <a href="mailto:jzhan354@syr.edu">jzhan354@syr.edu</a>
            <a
              href="https://scholar.google.com/citations?hl=en&user=c15b4VgAAAAJ"
              target="_blank"
              rel="noreferrer"
            >
              Google Scholar ↗
            </a>
            <a href="/jingni-zhang-cv.pdf" download>
              Download CV ↓
            </a>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Jingni Zhang</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </main>
  );
}
