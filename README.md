<p align="center">
  <img
    src="assets/images/readme-header.svg"
    alt="Victor Hannington Ochieng — Developer Portfolio"
    width="100%"
  >
</p>

<p align="center">
  <img
    src="assets/images/portfolio-preview.png"
    alt="Preview of Victor Hannington Ochieng's developer portfolio"
    width="100%"
  >
</p>

<p align="center">
  <a href="https://hannington-portfolio-kxzkrl7v7-hannington21-cell.vercel.app/">
    <strong>🌐 View Live Portfolio</strong>
  </a>
</p>

<p align="center">
  <strong>Software Engineering · Cybersecurity · Cloud & DevOps · Data Science</strong>
</p>

<p align="center">
  <a href="https://github.com/Hannington21-cell">
    <img src="https://img.shields.io/badge/GitHub-Hannington21--cell-181717?style=flat-square&logo=github" alt="GitHub">
  </a>
  <a href="https://github.com/Hannington21-cell/Hannington-Portfolio">
    <img src="https://img.shields.io/badge/Repository-Portfolio-8C8C8C?style=flat-square&logo=github" alt="Repository">
  </a>
  <img src="https://img.shields.io/badge/HTML5-Portfolio-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-Styling-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-Interactions-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
</p>

---

## About

Hi, I'm **Victor Hannington Ochieng**, a Computer Science student at Multimedia University of Kenya with an interest in building practical, reliable and secure software systems.

I enjoy exploring how technology works beneath the surface, from application development and backend systems to infrastructure, cybersecurity and data-driven solutions.

My work is shaped by curiosity, continuous learning and a practical approach to solving problems. I believe good engineering is not simply about making something work; it is about understanding the problem, making thoughtful decisions and building solutions that are useful, maintainable and secure.

This repository contains the source code for my personal developer portfolio.

## The Portfolio

The website is designed to present my technical interests, development journey, skills and selected work through a clean, engineering-inspired visual experience.

Rather than relying on a conventional portfolio template, the design uses a dark architectural aesthetic, structured layouts, restrained accents and subtle interactions.

### Design direction

- **Visual identity:** Dark graphite surfaces, silver typography and muted champagne-gold accents.
- **Interface:** Minimal navigation, structured content and translucent glass-inspired surfaces.
- **Typography:** Satoshi and IBM Plex Mono.
- **Layout:** Asymmetric compositions, generous spacing and responsive section layouts.
- **Experience:** Subtle movement and interaction without compromising readability or performance.

## Website Sections

| Section | Purpose |
|---|---|
| Home | Introduction and systems-inspired hero visual. |
| About | Personal introduction, interests and engineering philosophy. |
| Projects | A space for selected technical projects and their development stories. |
| Skills | Programming languages, frameworks, databases and technical tools. |
| Journey | Education, professional training and continuous learning. |
| Contact | Opportunities, collaboration and professional connections. |

## Interactive Features

The portfolio includes:

- Responsive navigation across desktop, tablet and mobile layouts.
- Active navigation highlighting based on the visible page section.
- Smooth anchor navigation.
- Cursor-following spotlight effect on supported desktop devices.
- Floating back-to-top control.
- Subtle section entrance reveals.
- Reduced-motion support for visitors who prefer fewer animations.
- Keyboard-visible focus states and a skip-navigation link.

## Technology Stack

| Technology | Role |
|---|---|
| HTML5 | Semantic page structure and content |
| CSS3 | Layout, responsive design, visual styling and animations |
| JavaScript | Navigation behaviour and interface interactions |
| Typography | Satoshi and IBM Plex Mono |
| Git & GitHub | Version control and project collaboration |

The website uses vanilla JavaScript and CSS without a frontend framework. The goal is to keep the implementation lightweight, maintainable and easy to understand.

## How the Portfolio Works

The portfolio is built around three core technologies that work together inside the browser.

```mermaid
flowchart TB
    A["VISITOR"] --> B["WEB BROWSER"]

    B --> C["index.html"]

    C --> D["css/style.css"]
    C --> E["css/responsive.css"]
    C --> F["js/main.js"]

    D --> G["Visual Design & Layout"]
    E --> H["Responsive Behaviour"]
    F --> I["Interface Interactions"]

    G --> J["RENDERED PORTFOLIO"]
    H --> J
    I --> J

    J --> K["Home · About · Projects"]
    J --> L["Skills · Journey · Contact"]

    classDef main fill:#202327,stroke:#c9bb83,color:#e9e9e6,stroke-width:1.5px
    classDef files fill:#191b1e,stroke:#888d94,color:#e9e9e6
    classDef output fill:#292920,stroke:#c9bb83,color:#e9e9e6

    class A,B,C main
    class D,E,F,G,H,I files
    class J,K,L output
```

### Responsibilities

| Component | Responsibility |
|---|---|
| `index.html` | Defines the semantic structure and content of the website. |
| `style.css` | Controls the visual identity, layouts and component styling. |
| `responsive.css` | Adapts the layout to different screen sizes. |
| `main.js` | Handles navigation, cursor effects, scrolling and section reveals. |

The browser brings these components together to deliver the complete portfolio experience.

## Project Structure

```text
Hannington-Portfolio/
│
├── assets/
│   └── images/
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   └── main.js
│
├── index.html
├── README.md
└── .gitignore
```

## Running Locally

You can run the portfolio locally without installing a framework or build system.

**1. Clone the repository**

```bash
git clone git@github.com:Hannington21-cell/Hannington-Portfolio.git
```

Alternatively, use HTTPS:

```bash
git clone https://github.com/Hannington21-cell/Hannington-Portfolio.git
```

**2. Enter the project directory**

```bash
cd Hannington-Portfolio
```

**3. Open the website**

Open `index.html` directly in your browser, or use the VS Code Live Server extension for local development.

## Development & Quality Checks

The project uses lightweight checks during development.

```bash
git diff --check
node --check js/main.js
```

Responsive behaviour should also be checked across desktop, tablet and mobile viewport sizes.

## Development Philosophy

A few principles guide how I approach development:

- **Understand before implementing.** Good solutions start with a clear understanding of the problem.
- **Build with intention.** Every component should serve a purpose.
- **Keep things maintainable.** Clear structure and readable code matter.
- **Consider security and reliability.** Software should be designed with more than its happy path in mind.
- **Keep learning.** Every project is an opportunity to deepen technical understanding.

## What's Next

The portfolio will continue to evolve as I complete and refine more technical projects.

Planned improvements include:

- Adding detailed project case studies, architecture diagrams and implementation decisions.
- Publishing project demonstrations and relevant screenshots.
- Connecting the portfolio to a live deployment.
- Refining the presentation as my technical experience grows.

## Connect

I'm interested in software engineering, cybersecurity, cloud infrastructure, open-source development and opportunities to collaborate on meaningful technical work.

<p align="center">
  <strong>Victor Hannington Ochieng</strong>
  <br>
  Nairobi, Kenya
  <br>
  <a href="https://github.com/Hannington21-cell">GitHub Profile ↗</a>
</p>
