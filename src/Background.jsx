const particles = Array.from({ length: 28 }, () => {
  const size = 7 + Math.random() * 14
  return {
    width: size,
    height: size,
    left: `${Math.random() * 100}vw`,
    animationDuration: `${14 + Math.random() * 20}s`,
    animationDelay: `${Math.random() * 10}s`,
  }
})

export default function Background() {
  return (
    <div className="bg-layer">
      <div className="grid-overlay"></div>
      <div id="particles">
        {particles.map((style, i) => <div key={i} className="particle" style={style} />)}
      </div>
    </div>
  )
}
