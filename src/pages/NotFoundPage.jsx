import {Link} from "react-router";

export default function NotFoundPage(){
    return (
        <section className="card center">
            <h2>page not found</h2>
            <p>The address you typed does not exist in Share A Plate Rwanda</p>
            <Link to="/" className="btn">Back to Home </Link>
        </section>
    );
}