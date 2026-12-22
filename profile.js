// Edit this file to update the portfolio. No build or package installation is needed.
const profile = {
  name: "Gaurav Nalavade",
  role: "AI & ML",
  roleAccent: "Developer",
  email: "gauravnalavade6042@gmail.com",
  github: "https://github.com/Gaurav151104",
  linkedin: "https://linkedin.com/in/gauravnalavade1511",
  location: "Kagal, Maharashtra, India",
  bio: [
    "I’m Gaurav, a computer science student at Rajarambapu Institute of Technology, graduating in 2027. I build models that recognize patterns in movement, speech and data.",
    "My team won Smart India Hackathon 2025 with Natyam AI, an app that recognizes hand gestures in classical Indian dance."
  ],
  highlights: [
    ["Education", "B.Tech in Computer Science & Engineering", "Rajarambapu Institute of Technology, Islampur · 2023–2027 · CPI 9.03"],
    ["Research", "Fault Detection in Collaborative Robots Using Deep Learning-Based Time Series Analysis", "Presented at ICT4SD 2026 in Goa"]
  ],
  skills: [
    ["Python", "SQL", "Java", "C++", "Pandas", "DuckDB", "Parquet", "Git", "AWS EC2", "Streamlit", "Plotly"],
    ["Machine Learning", "BERT", "YOLOv7", "MediaPipe", "XGBoost", "RAG", "Vector Embeddings", "NLP", "Deep Learning", "LLMs"]
  ],
  services: [
    ["Computer vision", "I build image datasets, extract hand landmarks with MediaPipe and train models to recognize gestures. My work on Natyam AI focused on the fine differences between dance mudras."],
    ["Natural language processing", "I turn speech transcripts into linguistic features and BERT embeddings, then compare how well different models handle the same task."],
    ["AI chatbots & retrieval", "I build chatbots that look up relevant passages using vector embeddings and give those passages to a language model as context for its answer."],
    ["Machine learning", "I prepare training data, engineer features and compare models with cross-validation. My work spans speech analysis and fault detection in collaborative robots."],
    ["Data analysis & visualization", "I use Python and SQL to clean large datasets and turn the results into interactive Streamlit dashboards with Plotly charts."]
  ],
  // Use a project-specific link in "url" when its source or demo is public.
  // "panel" chooses a section of the artwork. Set "image" to a local path to use a standalone image instead.
  projects: [
    {
      name: "Natyam AI", accent: "Mudra recognition",
      category: "Computer vision", year: "2025", panel: 0,
      alt: "Classical Indian dancer performing a mudra",
      summary: "Our app recognizes hand gestures in classical Indian dance. It won Smart India Hackathon 2025.",
      story: [
        "Two mudras can differ by the position of a single finger. To capture these details, I used MediaPipe to extract hand landmarks and build a custom dataset for our team.",
        "I reduced image noise, normalized the training images and trained a YOLOv7 model. It reached about 93% accuracy on our dataset. The project won Smart India Hackathon 2025."
      ],
      stack: ["Python", "MediaPipe", "YOLOv7"], url: ""
    },
    {
      name: "Speech", accent: "Dementia risk research",
      category: "NLP & machine learning", year: "Ongoing", panel: 1,
      alt: "A profile made from points of light and a speech waveform",
      summary: "My capstone explores whether patterns in speech can help flag early dementia risk.",
      story: [
        "I combined linguistic features with BERT representations and compared four models using five-fold cross-validation. I tested support vector machines, random forests, XGBoost and a multilayer perceptron.",
        "I also built a chatbot that retrieves context using vector embeddings before a language model answers a question. This ongoing research project has no clinical diagnostic use."
      ],
      stack: ["Python", "BERT", "XGBoost", "RAG"], url: ""
    },
    {
      name: "US Accidents", accent: "Data explorer",
      category: "Data analysis", year: "2026", panel: 2,
      alt: "Light trails on a multilane highway interchange at night",
      summary: "A six-page interactive dashboard for exploring 7.7 million US accident records.",
      story: [
        "Our team started with 46 columns of accident data. I used Pandas to fill in 3.4 million missing coordinates and standardize weather, ZIP code and time zone fields.",
        "I stored the cleaned data in Parquet and wrote more than 100 DuckDB queries. The Streamlit dashboard brings the results together in over 40 interactive Plotly charts."
      ],
      stack: ["Pandas", "DuckDB", "Streamlit", "Plotly"], url: ""
    }
  ]
};
