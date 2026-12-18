import { Link } from "react-router";

export default function HomePage() {
  return (
    <section>
      <div className="card hero">
        <h2>Good food should feed people, not bins.</h2>
        <p>
          Every day, restaurants, hotels and shops across Rwanda end up with food they can't sell.
          Share A Plate helps them pass it on to the shelters, schools and community groups
          nearby, while it's still fresh.
        </p>
        <div className="actions">
          <Link to="/donations/new" className="btn">I have food to share</Link>
          <Link to="/donations" className="btn btn-light">See what's been shared</Link>
        </div>
      </div>

      <h3>How it works</h3>
      <div className="grid">
        <div className="card">
          <strong>1. A donor posts it</strong>
          <p className="muted">Say what you have, about how many people it can feed, and where to pick it up.</p>
        </div>
        <div className="card">
          <strong>2. We find a match</strong>
          <p className="muted">The donation goes to a recipient organisation that can use it.</p>
        </div>
        <div className="card">
          <strong>3. Someone eats tonight</strong>
          <p className="muted">The recipient picks it up, and that food ends up on someone's plate.</p>
        </div>
      </div>
    </section>
  );
}
