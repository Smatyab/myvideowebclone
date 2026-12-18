"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";

export default function AddClarity() {
  const [update, setUpdate] = useState<boolean>(false);
  const showData = useRef<boolean>(false);

  useEffect(() => {
    const loadClarity = () => {
      if (!showData.current) {
        showData.current = true;
        setUpdate(true);
      }
    };

    const events = ["pointerdown", "mousedown", "mousemove", "keydown", "scroll", "touchstart"];
    events.forEach((event) => {
      window.addEventListener(event, loadClarity, {
        once: true,
        passive: true,
      });
    });

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, loadClarity);
      });
    };
  }, []);

  if (!showData.current || !update) {
    return null;
  }

  return <ClarityScript />;
}

function ClarityScript() {
  return (
    <Script
      id="ms-clarity"
      dangerouslySetInnerHTML={{
        __html: `
       (function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "wekfh437p9");
        `,
      }}
    />
  );
}
