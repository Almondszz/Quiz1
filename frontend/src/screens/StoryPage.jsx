function StoryPage() {
  return (
    <main className="page-main story-page">
      <section className="page-intro container">
        <span className="eyebrow">WHY WE'RE HERE</span>
        <h1>Good hospitality<br /><em>is our goal.</em></h1>
        <p>iOtel is at your service to give maximum comfort and a memorable experience.</p>
      </section>
      <section className="story-principles">
        <div className="container">
          <article className="principle-row">
            <span className="principle-number">01</span>
            <div><span className="eyebrow">OUR POINT OF VIEW</span><h2>Small can feel generous.</h2></div>
            <p>We make the most of every square metre without asking you to compromise on comfort. The details are quiet; the feeling stays with you.</p>
          </article>
          <article className="principle-row">
            <span className="principle-number">02</span>
            <div><span className="eyebrow">OUR KIND OF LUXURY</span><h2>Time is the real upgrade.</h2></div>
            <p>A seamless check-in, a good night’s sleep and a person who remembers your coffee. The best extras make your day feel more like your own.</p>
          </article>
          <article className="principle-row">
            <span className="principle-number">03</span>
            <div><span className="eyebrow">OUR TEAM</span><h2>Local at heart, always.</h2></div>
            <p>Our iOtel team is a group of kind people, good listeners and thoughtful hosts, all to abide by your needs.</p>
          </article>
        </div>
      </section>
      <section className="story-quote">
        <div className="container">
          <span className="eyebrow">THE iOTEL PROMISE</span>
          <blockquote>“Come for the place.<br />Leave feeling <em>more like yourself.</em>”</blockquote>
          <span className="quote-signature">A little thought from all of us at iOtel</span>
        </div>
      </section>
      <section className="story-footnote container">
        <div><span className="eyebrow">A REAL-WORLD DIFFERENCE</span><h2>Inspired by a smarter kind of stay.</h2></div>
        <p>At iOtel, we believe that a good stay should be a positive experience that leaves you feeling refreshed and renewed.</p>
      </section>
    </main>
  )
}

export default StoryPage
