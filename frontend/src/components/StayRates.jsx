import { stayRates } from '../data/hotel'
import SectionHeading from './SectionHeading'

function StayRates() {
  return (
    <section className="stay-rate-section section-space">
      <div className="container">
        <SectionHeading
          copy="Choose the length of stay that fits your plans."
          eyebrow="FLEXIBLE HOURS"
          title="A stay that works around you."
        />
        <div className="stay-rate-grid">
          {stayRates.map((rate) => (
            <article className="stay-rate-card" key={rate.name}>
              <span className="eyebrow">{rate.name}</span>
              <p className="stay-rate-duration">{rate.duration}</p>
              <p className="stay-rate-description">{rate.description}</p>
              <p className="stay-rate-price">{rate.price}</p>
            </article>
          ))}
        </div>
        <p className="rate-note">Sample rates are shown in Philippine pesos and are based on the supplied iOtel rate guide.</p>
      </div>
    </section>
  )
}

export default StayRates
