import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

/**
 * Site shell: shared Header + Footer wrapped around routed pages.
 * Each page renders its own hero band and decorative side bar.
 */
export default function Layout() {
  return (
    <div className="site relative" data-od-id="site-shell">
      <span className="deco-side" aria-hidden="true" />
      <Header />
      <main className="site__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
