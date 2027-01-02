import Navbar from "./Navbar";
import Footer from "./Footer";
import PageOutlet from "./PageOutlet";

// Wraps every route with a single, consistent Navbar + Footer.
// Individual pages no longer need to import either one themselves —
// this removes the risk of a page accidentally missing the navbar.
export default function Layout() {
  return (
    <>
      <Navbar />
      <PageOutlet />
      <Footer />
    </>
  );
}
