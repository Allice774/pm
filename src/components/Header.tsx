
type HeaderProps = {
  title: string
  description: string
}

function Header({ title, description }: HeaderProps) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default Header
