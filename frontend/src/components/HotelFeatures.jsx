import Icon from './Icon'

const features = [
  { icon: 'bed', title: 'The good kind of sleep', copy: 'Proper blackout, crisp linen and a mattress you’ll think about later.' },
  { icon: 'wifi', title: 'Everything, within reach', copy: 'Fast Wi-Fi, easy room controls and the little things already taken care of.' },
  { icon: 'sun', title: 'A slower morning', copy: 'A good coffee downstairs and a late checkout when the day allows.' },
]

function HotelFeatures() {
  return (
    <div className="feature-grid row">
      {features.map((feature) => (
        <article className="feature-item col-md-4" key={feature.title}>
          <span className="feature-icon"><Icon name={feature.icon} /></span>
          <h3>{feature.title}</h3>
          <p>{feature.copy}</p>
        </article>
      ))}
    </div>
  )
}

export default HotelFeatures
