# System & Deployment Architecture — UPSC India Governance Hub

This document describes the end-to-end architecture of the **India Governance & UPSC CSE Master Hub**, spanning live Government of India data ingestion, hourly automated updates, GitHub Pages delivery, and the zero-build Covasant-styled frontend.

## 1. High-Level Architecture Flow

```mermaid
flowchart TD
    subgraph Sources["1. Official Data & Media Sources"]
        PIB["PIB Official RSS 2.0 (pib.gov.in)"]
        GOI["24 GoI & 11 Recruitment Portals (HTTP 200)"]
        WIKI["Wikimedia Commons Assets (assets/*.svg, *.jpg)"]
    end

    subgraph Automation["2. Hourly Ingestion & GitOps Pipeline"]
        CRON["Hourly UPSC PIB Feed Updater (CRON_TZ=Asia/Kolkata 0 * * * *)"]
        PY["scripts/update_feed.py (fetch_pib_rss + pick_image)"]
        JSON["updates.json (10 live items + timestamp)"]
        GIT["Git Push (http.sslBackend=openssl -> origin/main)"]
    end

    subgraph Hosting["3. Hosting & Delivery"]
        GH["GitHub Repo: sivamohanbabu/upsc-india-governance-hub"]
        GHP["GitHub Pages CDN (HTTPS, branch main /)"]
        LOCAL["Local Dev Server (127.0.0.1:8766)"]
    end

    subgraph Frontend["4. Client Browser Application (Zero-Build ES6)"]
        HTML["index.html + styles.css (Covasant Editorial UI)"]
        DATA["data.js (53 Ministries, 36 States/UTs, Borders, Roles, Quiz)"]
        APP["app.js (Hourly Ticker, Toast, Speech API, Filters, Eligibility)"]
    end

    PIB -->|"HTTPS XML"| PY
    CRON -->|"Triggers every 60m"| PY
    PY -->|"Writes UTF-8 JSON"| JSON
    JSON --> GIT
    GIT --> GH
    GH -->|"pages-build-deployment"| GHP
    GHP -->|"Static Assets + updates.json?t=..."| HTML
    LOCAL --> HTML
    WIKI --> HTML
    GOI -.->|"Direct Outbound Links"| APP
    DATA --> APP
    HTML --> APP
```

## 2. Hourly Update Sequence (Server & Client Sync)

```mermaid
sequenceDiagram
    participant Cron as Hourly Cron (Asia/Kolkata 0 * * * *)
    participant Script as scripts/update_feed.py
    participant PIB as pib.gov.in RSS
    participant GitHub as GitHub Pages (main)
    participant Browser as User Browser (app.js)

    Cron->>Script: Trigger hourly run
    Script->>PIB: GET RssMain.aspx (ModId=6, Lang=1, Reg=3)
    PIB-->>Script: XML RSS 2.0 (latest releases)
    Script->>Script: Map keywords to local assets/*.jpg & write updates.json
    Script->>GitHub: Commit & push updates.json (if changed)
    GitHub->>GitHub: Rebuild Pages static bundle
    loop Every 3600s (or Next Alert click)
        Browser->>GitHub: fetch("updates.json?t=" + Date.now())
        GitHub-->>Browser: Latest 10 PIB items
        Browser->>Browser: Rotate Hero Image + Pop #notif-toast + Browser Notification
    end
```

## 3. Repository & Module Map

| Layer | File / Path | Responsibility |
| :--- | :--- | :--- |
| **Automation** | `scripts/update_feed.py` | Fetches PIB RSS XML, selects landmark images (`pick_image`), writes `updates.json` with safe fallback. |
| **Automation** | `scripts/hourly-updates.workflow.yml` | Optional GitHub Actions workflow template (`cron: "0 * * * *"`). |
| **Feed Output** | `updates.json` | Live JSON feed (`updated_utc`, `interval_minutes: 60`, `source`, `items[10]`). |
| **Static Data** | `data.js` | Curated UPSC syllabus, 28 States + 8 UTs, 15,106.7 km borders, MHA/53 Ministries, 24 GoI & 11 Job portals, eligibility rules, Viksit Bharat 2047 tracks, and Prelims quiz. |
| **UI Shell** | `index.html` | Covasant-inspired editorial structure: floating navbar, mobile pill strip, live ticker, hero carousel, sticky TOC, interactive tables/checkers, and `#notif-toast`. |
| **Styling** | `styles.css` | `#FFFFFF` canvas, `#122572` / `#0F1629` navy bands, `#0A4DD5` links, `#EC4430` CTAs, and responsive breakpoints (`<=1000px`, `<=600px`). |
| **Controller** | `app.js` | DOM rendering, scroll-spy, Web Speech `speechSynthesis`, Eligibility Checker (`isRoleEligible`), Quiz scoring, and 1-hour `setInterval` ticker/notification engine. |
| **Media** | `assets/` | Local SVG & JPG national symbols and landmarks (`flag_of_india.svg`, `emblem_of_india.svg`, `india_map.svg`, `sansad_bhavan.jpg`, `india_gate.jpg`, `supreme_court.jpg`, `isro_lvm3.jpg`, `bsf_soldier.jpg`). |
