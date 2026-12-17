import { Link } from "react-router";

export default function HomePage() {
  return (
    <section>
      <div className="card hero">
        <h2>Welcome to Share A Plate Rwanda</h2>
        <p>
          Share A Plate Rwanda moves surplus food from donors to the people who need it,
          from the moment a donation is posted until it is collected.
        </p>
        <div className="actions">
          <Link to="/donations/new" className="btn">New donation</Link>
          <Link to="/donations" className="btn btn-light">See donations</Link>
        </div>
      </div>
    </section>
  );
}
