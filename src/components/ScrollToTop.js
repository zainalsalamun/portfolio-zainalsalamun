import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({behavior:"instant"});
    else window.scrollTo({top:0,behavior:"instant"});
  }, [pathname, hash]);
  return null;
}

export default ScrollToTop;
