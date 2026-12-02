import Icon from '../components/Icon'

function NotFoundPage() {
  return (
    <main className="page-main not-found container">
      <span className="eyebrow">A SMALL DETOUR</span>
      <h1>We can’t find<br /><em>that room.</em></h1>
      <a className="btn btn-primary" href="#/">Back to the hotel <Icon name="arrow" /></a>
    </main>
  )
}

export default NotFoundPage
