    import Header from "./components/Header/Header.tsx";
    import Hero from "./components/Hero/Hero";
    import OurServices from "./components/OurServices/OurServices.tsx";
    import Spacer from "./components/Spacer/Spacer.tsx";
    import Gallery from "./components/Gallery/Gallery.tsx";
    import {Testimonials} from "./components/Testimonials/Testimonials.tsx";
    import Form from "./components/Form/Form.tsx";
    import Footer from "./components/Footer/Footer.tsx";
    import siteConfig from "../config/site.config.ts";
    import useIsMobile from "./hooks/useIsMobile.ts";
    import {useEffect} from "react";

    function App() {
        const isMobile = useIsMobile();

        useEffect(() => {
            document.documentElement.style.setProperty(
                '--header-height',
                `${isMobile
                    ? siteConfig.heightHeaderMobile
                    : siteConfig.heightHeaderWeb}px`
            );
        }, [isMobile]);

      return (
        <>
            <Header />
            <Hero />
            <OurServices />
            <Spacer size={isMobile ? 50 : 100} />
            <Gallery />
            <Spacer size={isMobile ? 50 : 100} />
            <Testimonials />
            <Spacer size={isMobile ? 50 : 100} />
            <Form />
            <Footer />
        </>
      )
    }

    export default App
