import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingContact from "../FloatingContact";
import { useEffect } from "react";

export default function Layout() {
  // Glow effect following mouse cursor
  useEffect(() => {
    const coords = { x: 0, y: 0 };
    const circlesRaw = document.querySelectorAll(".mouse-glow");
    const circles = Array.from(circlesRaw).map(el => ({
      el: el as HTMLElement,
      x: 0,
      y: 0
    }));

    const handleMouseMove = (e: MouseEvent) => {
      coords.x = e.clientX;
      coords.y = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId: number;

    const animateCircles = () => {
      let x = coords.x;
      let y = coords.y;

      circles.forEach((circle, index) => {
        circle.el.style.left = x - 150 + "px";
        circle.el.style.top = y - 150 + "px";
        
        circle.el.style.scale = String((circles.length - index) / circles.length);

        circle.x = x;
        circle.y = y;

        const nextCircle = circles[index + 1] || circles[0];
        x += (nextCircle.x - x) * 0.3;
        y += (nextCircle.y - y) * 0.3;
      });

      animationFrameId = requestAnimationFrame(animateCircles);
    };

    animateCircles();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-brand-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-primary/10 blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#00FF66]/5 blur-[150px]" />
      </div>
      
      {/* Mouse Follow Glow */}
      <div className="mouse-glow fixed w-[300px] h-[300px] rounded-full bg-brand-primary/10 blur-[100px] pointer-events-none z-50 transition-transform duration-75" />

      <Navbar />
      <main className="flex-1 relative z-10 pt-24">
        <Outlet />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
