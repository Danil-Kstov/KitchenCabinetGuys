import useIsMobile from "../../hooks/useIsMobile.ts";
import HeaderWeb from "./components/HeaderWeb.tsx";
import HeaderMobile from "./components/HeaderMobile.tsx";

const Header = () => {
    const isMobile = useIsMobile()

    return (
          isMobile ? <HeaderMobile /> : <HeaderWeb />
    )
}

export default Header