// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-tutoring-amp-mentoring",
          title: "Tutoring &amp; Mentoring",
          description: "One-on-one math and physics tutoring, and mentoring on research papers, science projects, websites and AI. All sessions are online.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/tutoring/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Research in cancer biology, immunology and genomics, and work in consulting, medical devices, materials and aerospace.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Education, research, publications and teaching.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "projects-cancer-cell-migration",
          title: 'Cancer Cell Migration',
          description: "Why cancer cells move differently on materials that relax over time.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-solid-stress-in-tumors",
          title: 'Solid Stress in Tumors',
          description: "Cell swelling, driven by a lack of nutrients, builds pressure inside tumors.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_tumor_solid_stress/";
            },},{id: "projects-chromoverse",
          title: 'ChromoVerse',
          description: "One generative AI model linking genome structure, accessibility and gene expression.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_chromoverse/";
            },},{id: "projects-immune-synapse-mechanics",
          title: 'Immune Synapse Mechanics',
          description: "How the softness and flow of a surface affects T cell activation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_immune_synapse/";
            },},{id: "projects-nuclear-mechanics",
          title: 'Nuclear Mechanics',
          description: "How a cell&#39;s attachments set how long its nucleus responds to force.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_nuclear_mechanics/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%76%73%76%69%76%65%6B%39%39@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/vs-vivek", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/vsvivek99", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=sq89ywUAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
