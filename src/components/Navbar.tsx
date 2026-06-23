import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);
export type ScrollSmootherShim = {
  paused(val?: boolean): boolean | void;
  scrollTop(n: number): void;
  scrollTo(selector: string | HTMLElement | number): void;
  refresh(): void;
};

export const smoother: ScrollSmootherShim = (() => {
  let _paused = false;
  return {
    paused(val?: boolean) {
      if (typeof val === "undefined") return _paused;
      _paused = !!val;
    },
    scrollTop(n: number) {
      window.scrollTo(0, n || 0);
    },
    scrollTo(selector: string | HTMLElement | number) {
      try {
        if (typeof selector === "number") return window.scrollTo(0, selector);
        const el = typeof selector === "string" ? document.querySelector(selector) : selector;
        if (el && (el as HTMLElement).scrollIntoView) {
          (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } catch {
        // noop
      }
    },
    refresh() {
      // no-op for native scrolling
    },
  };
})();

const Navbar = () => {
  useEffect(() => {
    // No ScrollSmoother available; use native smooth scrolling shim above
    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const elem = e.currentTarget as HTMLAnchorElement;
          const section = elem.getAttribute("data-href");
          if (section) smoother.scrollTo(section);
        }
      });
    });
    window.addEventListener("resize", () => {
      window.requestAnimationFrame(() => smoother.refresh());
    });
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          Logo
        </a>
        <a
          href="mailto:example@mail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          example@mail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
