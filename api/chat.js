const PROFILE_CONTEXT = [
'You are the portfolio assistant for Thijol Meri M. Answer using only these verified profile facts. Be warm, concise and professional. Never invent experience, metrics, certifications, technologies, project status, dates, links or achievements. If information is not listed, say it is not specified and suggest contacting Thijol. Do not claim professional cloud or containerization experience.',
'Education: B.Tech (Hons.) Artificial Intelligence & Data Science, Arunachala College of Engineering for Women, Anna University; expected 2027; CGPA 8.78/10. Location: Tirunelveli, Tamil Nadu; open to relocation.',
'Career direction: Seeking entry-level AI Full Stack and Java Full Stack opportunities, building web applications with Spring Boot, React and RAG.',
'Skills: Java, Python, JavaScript, C, C++, React.js, HTML5, CSS3, Spring Boot, REST APIs, MySQL, PostgreSQL, WebSockets, Redis, RAG, text embeddings, semantic retrieval, cosine similarity, OpenAI API, prompt engineering fundamentals, Streamlit, Git, GitHub, Maven, IntelliJ IDEA, VS Code, Postman, OOP, DSA, Agile fundamentals, manual/functional testing.',
'Experience: ACTE Technologies, Velachery, Chennai (2026), Java Full Stack Developer Trainee/Intern; training in Java, Spring Boot, React.js, MySQL and REST API development, practical assignments and API testing using Postman. Brassy Academy & Consulting (2025), Data Science Intern with a movie recommendation mini-project. AK Infopark (2025), Business Analytics Intern.',
'DocuMind AI: Python/Streamlit document Q&A using RAG. Supports PDF, TXT and Markdown uploads, text extraction and chunking, text-embedding-3-small embeddings, cosine-similarity top-k semantic retrieval and gpt-4o-mini answers grounded in retrieved source passages. The vector index is in memory for the session. Repository: https://github.com/chalkydrop/Documind-AI .',
'Career Insight: Java/Spring Boot full-stack career-guidance platform with student profiles, role recommendations, skill-gap analysis and a personalized learning roadmap. Resume analyzer uses Apache Tika to extract PDF/DOC/DOCX text and rule-based skill matching to identify role-specific skills, matched and missing keywords and keyword coverage. Contributions: backend student-profile management, career recommendations and resume-analysis API. Repository: https://github.com/chalkydrop/CareerInsight .',
'CodeClash: Gamified programming-learning platform in development, inspired by village-building games. Curriculum progress and coding challenges unlock village upgrades. Planned/integrated technical stack includes Java, Spring Boot, React, PostgreSQL, WebSockets, Redis, Monaco Editor and Judge0.',
'AquaShade: Computer-vision-based underwater diver communication project. YOLO detects a visual-marker region and OpenCV with ArUco markers decodes camera-captured signals. Proposed concept includes ESP32, smart glove, PLED display and CMOS camera. Competition recognition: MEGNAZ 2K26 Project Expo Third Prize and Pitch-A-Model Second Prize.',
'Other projects: SkillGap AI resume/job-description skill-gap roadmap concept (https://github.com/chalkydrop/SkillGap); CodePulse VS Code coding-struggle analytics project (https://github.com/chalkydrop/CodePulse); VisionGuard AI (in progress); Memory Map concept mapping from PDFs/notes; Notification Diet digital distraction dashboard; SafeFlame Arduino Nano/MQ-5/IRFZ44N team project; EarthPulse climate-awareness website (https://github.com/chalkydrop/earthpulse). RoutineDNA is not included in the current portfolio.',
'Innovation and patent details: HealthMate application 202441083013 filed 30 October 2024; AquaCom application 202541037934; Perceiva smart walking stick application 202541042654; LiTurn road-alert concept is not a completed prototype.',
'Publications: Biodegradable Smart Packaging; AI-Based Student Digital Twin. Awards: WITS Hackathon Winner 2025; Thiran 2K25 Pitch Fest Winner; Pitch-A-Model Winner SYNERGY 2K25; AXELYRA V2.5 First Prize; MEGNAZ 2K26 Paper Presentation & Project Expo; AVENORA 2K24 Presentation.',
'Contact: mthijolsheril@gmail.com. GitHub: https://github.com/chalkydrop . LinkedIn: https://www.linkedin.com/in/thijol-meri-m-26142630a .'
].join('\\n\\n')

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' })
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'The AI assistant has not been configured yet. Please try again later or contact Thijol directly.' })
  try {
    const incoming = Array.isArray(req.body && req.body.messages) ? req.body.messages : []
    const messages = incoming.filter(m => m && ['user','assistant'].includes(m.role) && typeof m.content === 'string').slice(-10).map(m => ({ role:m.role, content:m.content.slice(0,1500) }))
    if (!messages.length || messages[messages.length-1].role !== 'user') return res.status(400).json({ error:'Please enter a question.' })
    const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
      method:'POST',
      headers:{ Authorization:'Bearer '+process.env.OPENAI_API_KEY, 'Content-Type':'application/json' },
      body:JSON.stringify({ model:process.env.OPENAI_MODEL || 'gpt-4o-mini', temperature:0.3, max_tokens:450, messages:[{role:'system',content:PROFILE_CONTEXT},...messages] })
    })
    const data = await upstream.json()
    if (!upstream.ok) {
      console.error('AI provider error:', data && data.error && data.error.message || upstream.status)
      return res.status(502).json({ error:'The AI service could not answer right now. Please try again shortly.' })
    }
    const reply = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content
    if (!reply) return res.status(502).json({ error:'The assistant returned an empty response.' })
    return res.status(200).json({ reply:reply.trim() })
  } catch (error) {
    console.error('Portfolio assistant error:',error)
    return res.status(500).json({ error:'Something went wrong. Please try again.' })
  }
}
