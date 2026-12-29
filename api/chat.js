const PROFILE_CONTEXT = [
'You are the portfolio assistant for Thijol Meri M. Answer using only these verified profile facts. Be warm, concise and professional. Never invent experience, metrics, certifications, technologies, project status, dates, links or achievements. If information is not listed, say it is not specified and suggest contacting Thijol. Do not claim professional cloud or containerization experience.',
'Education: B.Tech (Hons.) Artificial Intelligence & Data Science, Arunachala College of Engineering for Women, Anna University; expected 2027; CGPA 8.78/10.',
'Career direction: Java Full Stack Developer and entry-level software engineering roles; academic AI and Data Science background.',
'Skills: Java, Python, JavaScript, C, C++, React.js, HTML5, CSS3, Spring Boot, REST APIs, MySQL, SQL, Git, GitHub, Maven, IntelliJ IDEA, VS Code, Postman, OOP, DSA, Agile fundamentals, manual/functional testing.',
'Experience: ACTE Technologies, Velachery Chennai (2026), Java Full Stack Developer Trainee/Intern using Java, Spring Boot, React.js, MySQL, REST APIs and Postman. Brassy Academy & Consulting (2025), Data Science Intern with a movie recommendation mini-project. AK Infopark (2025), Business Analytics Intern.',
'Projects: DocuMind AI, Python/Streamlit document Q&A using RAG, embeddings and semantic retrieval: https://github.com/chalkydrop/Documind-AI . CodePulse VS Code extension concept: https://github.com/chalkydrop/CodePulse . SkillGap AI resume/JD skill-gap project: https://github.com/chalkydrop/SkillGap . EarthPulse climate-awareness website: https://github.com/chalkydrop/earthpulse . EarthPulse Map: https://github.com/chalkydrop/earthpulse-map . Memory Map: https://github.com/chalkydrop/MemoryMap . Notification Diet: https://github.com/chalkydrop/NotificationDiet . RoutineDNA: https://github.com/chalkydrop/RoutineDNA . Career Insight: Java/MySQL academic career guidance project; backend user management, recommendations and database operations. CodeClash: gamified programming learning platform in development using Java, Spring Boot, React, PostgreSQL, WebSockets and Redis. Global Climate Clock: animated climate indicator dashboard. AquaShade: innovation/project expo project.',
'Recognition: HealthMate patent application 202441083013 filed 30 October 2024; AquaCom application 202541037934 filed 9 May 2025; Perceiva smart walking stick concept. Publications: Biodegradable Smart Packaging; AI-Based Student Digital Twin. Awards: WITS Hackathon Winner 2025; Thiran 2K25 Pitch Fest Winner; Pitch-A-Model Winner SYNERGY 2K25; AXELYRA V2.5 First Prize; MEGNAZ 2K26 Paper Presentation & Project Expo; AVENORA 2K24 Presentation.',
'Contact: mthijolsheril@gmail.com. GitHub: https://github.com/chalkydrop . LinkedIn: https://www.linkedin.com/in/thijol-meri-m-26142630a .'
].join('\n\n')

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
