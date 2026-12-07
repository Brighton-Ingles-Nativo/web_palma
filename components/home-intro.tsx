"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const palms = [
  { id: "left-outer", side: "left", mirrored: false, scrollDuration: 0.68 },
  { id: "left-inner", side: "left", mirrored: true, scrollDuration: 1.05 },
  { id: "right-inner", side: "right", mirrored: true, scrollDuration: 0.82 },
  { id: "right-middle", side: "right", mirrored: false, scrollDuration: 0.95 },
  { id: "right-outer", side: "right", mirrored: false, scrollDuration: 0.74 },
] as const;

export function HomeIntro() {
  const introRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const videoFrameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const intro = introRef.current;
    const stage = stageRef.current;
    const logo = logoRef.current;
    const videoFrame = videoFrameRef.current;
    const video = videoRef.current;
    if (!intro || !stage || !logo || !videoFrame || !video) return;

    gsap.registerPlugin(ScrollTrigger);
    const header = document.querySelector<HTMLElement>(".site-header");
    const motion = gsap.matchMedia();

    let playbackPending = false;
    const startVideoPlayback = () => {
      if (!video.paused || playbackPending) return;

      playbackPending = true;
      video.muted = true;
      video.autoplay = true;
      void video.play()
        .catch(() => undefined)
        .finally(() => {
          playbackPending = false;
        });
    };

    window.addEventListener("scroll", startVideoPlayback, { passive: true });
    document.addEventListener("scroll", startVideoPlayback, { capture: true, passive: true });
    window.addEventListener("wheel", startVideoPlayback, { passive: true });
    window.addEventListener("touchend", startVideoPlayback, { passive: true });
    window.addEventListener("pointerup", startVideoPlayback, { passive: true });
    if (window.scrollY > 0) startVideoPlayback();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const palmElements = gsap.utils.toArray<HTMLElement>(
        ".home-intro__palm",
        stage,
      );

      const exitDistance = (palm: HTMLElement) => {
        const horizontal = palm.dataset.side === "left"
          ? palm.offsetLeft + palm.offsetWidth * 1.5
          : stage.clientWidth - palm.offsetLeft + palm.offsetWidth * 0.5;
        return Math.max(horizontal + 40, stage.clientWidth * 0.12);
      };

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: intro,
          start: "top top",
          end: () => `+=${stage.clientHeight}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      if (header) {
        header.inert = true;
        ScrollTrigger.create({
          trigger: intro,
          start: "top top",
          end: "bottom top",
          onUpdate: () => {
            header.inert = intro.getBoundingClientRect().bottom > 0;
          },
        });
      }

      palmElements.forEach((palm) => {
        const distance = exitDistance(palm);
        timeline.to(palm, {
          x: (palm.dataset.side === "left" ? -1 : 1) * distance,
          y: distance,
          duration: Number(palm.dataset.scrollDuration ?? 1.05),
          ease: "none",
        }, 0);
      });

      timeline.to(logo, {
        autoAlpha: 0,
        y: -stage.clientHeight * 0.08,
        duration: 0.25,
        ease: "none",
      }, 0.12);

      timeline.fromTo(videoFrame, {
        autoAlpha: 0,
      }, {
        autoAlpha: 1,
        duration: 0.32,
        ease: "none",
      }, 0.12);

      return () => {
        if (header) header.inert = false;
      };
    });

    return () => {
      window.removeEventListener("scroll", startVideoPlayback);
      document.removeEventListener("scroll", startVideoPlayback, true);
      window.removeEventListener("wheel", startVideoPlayback);
      window.removeEventListener("touchend", startVideoPlayback);
      window.removeEventListener("pointerup", startVideoPlayback);
      motion.revert();
      if (header) header.inert = false;
    };
  }, []);

  return (
    <section className="home-intro" ref={introRef} aria-label="Presentación de Palma del Río">
      <div className="home-intro__stage" ref={stageRef}>
        {palms.map((palm) => (
          <div
            className={`home-intro__palm home-intro__palm--${palm.id}${palm.mirrored ? " home-intro__palm--mirrored" : ""}`}
            data-side={palm.side}
            data-scroll-duration={palm.scrollDuration}
            aria-hidden="true"
            key={palm.id}
          >
            <Image
              className="home-intro__palm-art"
              src="/images/decor/hoja-palma.svg"
              alt=""
              width={390}
              height={830}
              unoptimized
            />
          </div>
        ))}

        <div className="home-intro__video-frame" ref={videoFrameRef}>
          <video
            className="home-intro__video"
            ref={videoRef}
            muted
            loop
            playsInline
            preload="auto"
            poster="/videos/palma-home-poster.jpg"
            aria-hidden="true"
          >
            <source src="/videos/palma-home.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="home-intro__logo" ref={logoRef}>
          <Image
            src="/images/marca/palma-del-rio-logo-light.png"
            alt="Palma del Río Inmobiliaria"
            width={3090}
            height={733}
            priority
            sizes="(max-width: 700px) 78vw, 650px"
          />
        </div>

        <h1 className="home-intro__title">Palma del Río: proyectos inmobiliarios en el sur del Perú</h1>
      </div>
    </section>
  );
}
