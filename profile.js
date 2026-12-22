// Edit this file to update the portfolio. No build or package installation is needed.
const profile = {
  name: "Gaurav Nalavade",
  role: "Frontend & ML",
  roleAccent: "Developer",
  email: "gauravnalavade6042@gmail.com",
  github: "https://github.com/Gaurav151104",
  linkedin: "https://linkedin.com/in/gauravnalavade1511",
  location: "Kagal, Maharashtra, India",
  bio: [
    "I’m Gaurav Nalavade. I build responsive websites with React.js, HTML, CSS and JavaScript. I also work on machine learning and chatbots that answer questions about documents.",
    "My team won Smart India Hackathon 2025 with Natyam AI, an app that recognizes hand gestures in classical Indian dance."
  ],
  highlights: [
    ["Education", "B.Tech in Computer Science & Engineering", "Rajarambapu Institute of Technology, Islampur · 2023–2027 · CPI 9.03"],
    ["Leadership", "Technical Head, CSESA", "I organized three events for the Department of Computer Science and Engineering at RIT."]
  ],
  presentations: [
    {
      conference: "ADCIS 2026",
      details: "9–10 October 2026",
      title: "Dimensionality-Normalized Interpretability and Multi-Method Divergence in Multimodal Dementia Detection from Speech"
    },
    {
      conference: "ICT4SD 2026",
      details: "Goa, India",
      title: "Fault Detection in Collaborative Robots Using Deep Learning-Based Time Series Analysis"
    }
  ],
  skills: [
    ["React.js", "HTML", "CSS", "JavaScript", "Responsive Web Design", "Git", "GitHub", "Python", "SQL", "Java", "C++", "AWS EC2"],
    ["Machine Learning", "Chatbots", "LangChain", "RAG", "Chroma", "Groq", "Vector Embeddings", "YOLOv7", "MediaPipe", "XGBoost", "Deep Learning"]
  ],
  services: [
    ["Frontend development", "I build responsive interfaces with React.js, HTML, CSS and JavaScript. I focus on reusable components, clear navigation and layouts that work on phones and desktops."],
    ["Machine learning", "I prepare training data, engineer features and compare models using cross-validation. My research covers speech patterns and fault detection in collaborative robots."],
    ["Chatbots & RAG", "I build chatbots that retrieve relevant passages before answering a question. My PDF RAG Assistant shows the file, page number and supporting excerpt so readers can check each answer."],
    ["Computer vision", "I build image datasets, extract hand landmarks with MediaPipe and train models to recognize gestures. My work on Natyam AI focused on the fine differences between dance mudras."]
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
      category: "Machine learning", year: "Ongoing", panel: 1,
      alt: "A profile made from points of light and a speech waveform",
      summary: "My capstone explores whether patterns in speech can help flag early dementia risk.",
      story: [
        "I combined linguistic features with BERT representations and compared four models using five-fold cross-validation. I tested support vector machines, random forests, XGBoost and a multilayer perceptron.",
        "I also built a chatbot that retrieves context using vector embeddings before a language model answers a question. This ongoing research project has no clinical diagnostic use."
      ],
      stack: ["Python", "BERT", "XGBoost", "RAG"], url: ""
    },
    {
      name: "PDF RAG", accent: "Assistant",
      category: "Chatbots", year: "2026", image: "./assets/pdf-rag.png",
      alt: "PDF RAG Assistant with a three-page company policy loaded and a field for questions",
      summary: "Ask a question across multiple PDFs and check the answer against the file, page number and original passage.",
      story: [
        "I built a Streamlit chatbot for people who need to find answers in long documents. It splits each PDF into overlapping passages, creates embeddings locally with MiniLM and keeps the search index in memory with Chroma.",
        "For each question, LangChain retrieves four relevant passages. A language model running on Groq uses them to answer. The interface shows the source pages and excerpts so readers can verify the response."
      ],
      stack: ["Python", "Streamlit", "LangChain", "MiniLM", "Chroma", "Groq"],
      url: "https://github.com/Gaurav151104/PDF-RAG-Assistant"
    }
  ]
};
