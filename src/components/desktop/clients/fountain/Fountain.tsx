import { useEffect, useRef } from "react";

import View from "../../../view";

type Particle = {
  position: { x: number; y: number };
  velocity: { x: number; y: number };
  timeToLive: number;
};

function initializeParticle(
  particle: Particle = {
    position: { x: 0, y: 0 },
    velocity: { x: 0, y: 0 },
    timeToLive: 0,
  },
) {
  particle.position.x = 0;
  particle.position.y = 0;
  particle.velocity.x = (Math.random() - 0.5) / 30;
  particle.velocity.y = (Math.random() + 0.5) / 10;
  particle.timeToLive = Math.round(Math.random() * 3000);

  return particle;
}

const particles = Array.from({ length: 100 }, () => initializeParticle());

export default function Fountain() {
  const particleRefs = useRef(new Map<number, SVGElement>());

  useEffect(() => {
    let previousTimeStamp = 0;

    const animate = (timeStamp: number) => {
      if (previousTimeStamp === 0) {
        previousTimeStamp = timeStamp;
      }

      const deltaTime = timeStamp - previousTimeStamp;

      particles.map((particle, index) => {
        particle.position.x += particle.velocity.x * deltaTime;
        particle.position.y += particle.velocity.y * deltaTime;

        particle.velocity.y -= 0.0001 * deltaTime;
        particle.timeToLive -= deltaTime;

        if (particle.timeToLive <= 0) {
          initializeParticle(particle);
        }

        const particleElement = particleRefs.current.get(index);

        if (particleElement) {
          particleElement.style.translate = `${particle.position.x + 50}px ${133 - particle.position.y}px`;
          particleElement.style.opacity = `${particle.timeToLive / 3000}`;
        }
      });

      previousTimeStamp = timeStamp;

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, []);

  return (
    <View flex as="svg" viewBox="0 0 100 133">
      {particles.map((particle, index) => (
        <circle ref={(node) => void particleRefs.current.set(index, node as SVGElement)} r="1" />
      ))}
    </View>
  );
}
