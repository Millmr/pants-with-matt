import { Link } from "react-router";
import PantsIllustration from "../components/PantsIllustration";

export default function NotFound() {
  return (
    <section className="not-found">
      <PantsIllustration shape="tucked" className="not-found-art" />
      <h1>These pants have wandered off.</h1>
      <p>There's no fold at this address.</p>
      <Link className="button" to="/">
        Back to all folds
      </Link>
    </section>
  );
}
