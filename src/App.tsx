// Components.
import Document from "./components/document";
import TopNav from "./components/topNav";
import Intro from "./components/intro";
import Experience from "./components/experience";
import Portfolio from "./components/portfolio";
import FunFacts from "./components/funFacts";
import Contact from "./components/contact";
import Footer from "./components/footer";
import BackToTop from "./components/backTop";
import Preloader from "./components/preloader";

// Browser JS.
// Data.
import { Provider } from "react-redux";
import { createStore } from "redux";
import rootReducer from "./store/reducers/rootReducer";

const store = createStore(rootReducer, {});

export const App = () => {
  return (
    <Provider store={store}>
      <div data-bs-spy="scroll" data-bs-target=".navbar.fixed-top" data-bs-offset="0">
        <Document />
        <TopNav />
        <Intro />
        <Experience />
        <Portfolio />
        <FunFacts />
        <Contact />
        {/*
        Using simplified Experience variant
        <Resume />
        */}
        <Footer />
        <BackToTop />
        <Preloader />
      </div>
    </Provider>
  );
};
