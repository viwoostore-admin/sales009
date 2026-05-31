import Home from './pages/Home';
import DesignSystem from './pages/DesignSystem';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Home": Home,
    "DesignSystem": DesignSystem,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};