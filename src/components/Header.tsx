
type HeaderProps = {
  title: string
  description: string
}

function Header({ title, description }: HeaderProps) {
  return (
    <div className="page-header">
      <div>
        <p className="header-eyebrow">MEDICARE MANAGEMENT ✦</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      <div className="header-decoration">
        🌿
      </div>
    </div>
  )
}

export default Header
