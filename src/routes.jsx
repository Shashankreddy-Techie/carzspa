import { Home, Profile, Services, Video, Contact, Gallery, Team, Portfolio } from "@/pages";

import Api from "./pages/Api";

export const routes = [
  {
    name: "home",
    path: "/home",
    element: <Home />,
  },
  {
    name: "About",
    path: "/profile",
    element: <Profile />,
  },
  {
    name: "Services",
    path: "/services",
    element: <Services />,
  },
  {
    name: "Video",
    path: "/video",
    element: <Video />,
  },
  {
    name: "Gallery",
    path: "/gallery",
    element: <Gallery />,
  },
  {
    name: "Testimonials",
    path: "/team",
    element: <Team />,
  },
  {
    name: "Portfolio",
    path: "/portfolio",
    element: <Portfolio />,
  },

  {
    name: "Contact Us",
    path: "/contact",
    element: <Contact />,
  },
  {
    name: "Api Fetch",
    path: "/api",
    element: <Api />,
  },
];

export default routes;
