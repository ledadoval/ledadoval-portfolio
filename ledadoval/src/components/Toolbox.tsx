const skills = [
  { title: 'Front-end', tools: 'HTML, CSS, JavaScript, React, WordPress' },
  { title: 'Back-end', tools: 'Node.js, .NET, Java, MySQL' },
  { title: 'Data', tools: 'Python, MySQL' },
  { title: 'Design & growth', tools: 'Figma, SEO, Git' },
]

export default function Toolbox() {
  return (
    <div className="toolbox" aria-label="Toolbox">
      {skills.map((skill) => (
        <div className="tool" key={skill.title}>
          <h3>{skill.title}</h3>
          <p>{skill.tools}</p>
        </div>
      ))}
    </div>
  )
}
