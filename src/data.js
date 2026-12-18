const data = {
    header: {
        name: "Pranav",
        title: "I'm Pranav",
        email: "prnvjn@icloud.com",
        
        resume: "https://drive.google.com/file/d/1Xwf0WihaUkvpsV5izjoDMDwbQCZhTgJa/view?usp=sharing",
        linkedin: " https://www.linkedin.com/in/pranavvj/",
        github: "https://github.com/prnvjn"
      },

    about: {

      heading: "About",
      subheading: "Backend engineer, now building evaluated AI agents.",
description:["I'm <strong>Pranav Jain</strong>, a backend-focused full-stack engineer and former <strong>Associate Backend Engineer at GitLab</strong> on the Source Code team.","I build LLM-powered features end to end: RAG, structured outputs, multi-agent workflows, and evaluation pipelines that pair automated scoring with human review. I'm looking for <strong>Forward Deployed Engineer</strong> and <strong>AI Engineer</strong> roles in San Francisco, or in Germany, the Netherlands or Luxembourg with visa sponsorship."],


skills: ["Ruby on Rails","Python","FastAPI","Node.js/Express","REST/GraphQL APIs","Postgres","SQLite","React","TypeScript","Next.js","Tailwind CSS","RAG","LangGraph","Instructor/Pydantic","OpenRouter","Claude API","Ollama","Evals","RSpec","CI/CD","Docker","Kubernetes","AWS","GCP"],

    },
  
   projects:
   { 
    heading:"Projects",
    subheading:"Here you will find a list of my personal projects",

    projectsList : [
       

      {
        title: "Creator Verse",
        description: "Creator Verse is a React app that lets users discover, follow, and manage their favorite content creators effortlessly. It supports CRUD operations, allowing users to add, edit, and delete creators. The app provides key information, such as names, URLs, descriptions, and image links, to keep users connected with their digital idols.",
        technologies: ["React", "Vite", "JavaScript","Supa Base","SQL"],
        image: "https://raw.githubusercontent.com/prnvjn/dev-portfolio/main/src/images/creatorverse.webp",
        preview: "https://creatorverse.netlify.app/",
        sourceCode:"https://github.com/prnvjn/codepath-web103-prework"

      },
      {
        title: "Portfolio Tracker",
        description: "The \"Portfolio Tracker\" is a user-friendly web application that enables users to input historical asset portfolio data and visualize its current worth based on the specified start date, initial balance, and allocation.",
        technologies: ["React", "Vite","Tailwind"],
        image: "https://raw.githubusercontent.com/prnvjn/dev-portfolio/main/src/images/assetTracker.webp",
        preview: "https://snazzy-mermaid-ca10eb.netlify.app",
        sourceCode:"https://github.com/prnvjn/asset-calculator"
      },
      {
        title: "Food Truck Locator",
        description: "A service that tells the user what types of food trucks might be found near a specific location on a map. Based on data provided by San Francisco Government",
        technologies: ["React", "Vite","Tailwind"],
        image: "https://raw.githubusercontent.com/prnvjn/dev-portfolio/main/src/images/FoodTruckInSF.webp",
        preview: "https://foodtruckinsf.netlify.app",
        sourceCode:"https://github.com/prnvjn/food-truck-app"
      }
    ]}
  };
  
  export default data;
  