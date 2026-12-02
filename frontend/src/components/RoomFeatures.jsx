import { roomFeatures } from '../data/hotel'
import SectionHeading from './SectionHeading'

function RoomFeatures() {
  return (
    <section className="room-features-section section-space">
      <div className="container">
        <SectionHeading
          copy="Thoughtful comforts and practical details come with every stay."
          eyebrow="IN EVERY ROOM"
          title="Made for feeling at home."
        />
        <div className="room-features-grid">
          {roomFeatures.map(({ category, items }) => (
            <article className="room-feature-card" key={category}>
              <h3>{category}</h3>
              <ul>
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RoomFeatures
