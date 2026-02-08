import { useRef } from 'react';
import Sketch from 'react-p5';

class Agent {
  constructor(p5, img, x, y, size) {
    this.p5 = p5;
    this.img = img;
    this.basePos = p5.createVector(x, y);
    this.pos = this.basePos.copy();
    this.size = size;
    this.floatOffset = p5.random(1000);
  }
  update() {
    let floatY = this.p5.sin(this.p5.frameCount * 0.03 + this.floatOffset) * 8;
    this.pos.y = this.basePos.y + floatY;
  }
  display() {
    this.p5.imageMode(this.p5.CENTER);
    this.p5.image(this.img, this.pos.x, this.pos.y, this.size, this.size);
  }
}

class Bokeh {
  constructor(p5, type) {
    this.p5 = p5;
    this.pos = p5.createVector(p5.random(p5.width), p5.random(p5.height));
    this.noiseOffset = p5.createVector(p5.random(1000), p5.random(1000));
    this.baseSize = p5.random(60, 180);
    this.size = this.baseSize;
    this.type = type;
    if (this.type === 'warm') {
      this.color = p5.color(255, p5.random(120, 180), p5.random(20, 80), p5.random(100, 180));
    } else {
      this.color = p5.color(p5.random(40, 100), p5.random(100, 200), 255, p5.random(80, 150));
    }
  }
  update() {
    let nX = this.p5.noise(this.noiseOffset.x);
    let nY = this.p5.noise(this.noiseOffset.y);
    let vel = this.p5.createVector(this.p5.map(nX, 0, 1, -0.5, 0.5), this.p5.map(nY, 0, 1, -0.5, 0.5));
    this.pos.add(vel);
    this.noiseOffset.add(0.005, 0.005);
    if (this.pos.x < -this.size) this.pos.x = this.p5.width + this.size;
    if (this.pos.x > this.p5.width + this.size) this.pos.x = -this.size;
    if (this.pos.y < -this.size) this.pos.y = this.p5.height + this.size;
    if (this.pos.y > this.p5.height + this.size) this.pos.y = -this.size;
    this.size = this.baseSize + this.p5.sin(this.p5.frameCount * 0.01 + this.pos.x) * 10;
  }
  display() {
    this.p5.noStroke();
    this.p5.fill(this.color);
    this.p5.circle(this.pos.x, this.pos.y, this.size);
  }
}

class Particle {
  constructor(p5) {
    this.p5 = p5;
    this.pos = p5.createVector(p5.random(p5.width), p5.random(p5.height));
    let angle = p5.random(p5.TWO_PI);
    this.vel = p5.createVector(p5.cos(angle), p5.sin(angle)).mult(p5.random(0.1, 0.3));
    this.size = p5.random(1, 3);
    this.initialAlpha = p5.random(100, 200);
  }
  update() {
    this.pos.add(this.vel);
    if (this.pos.x < 0) this.pos.x = this.p5.width;
    if (this.pos.x > this.p5.width) this.pos.x = 0;
    if (this.pos.y < 0) this.pos.y = this.p5.height;
    if (this.pos.y > this.p5.height) this.pos.y = 0;
  }
  display() {
    this.p5.noStroke();
    let a = this.initialAlpha + this.p5.sin(this.p5.frameCount * 0.05 + this.pos.x) * 50;
    this.p5.fill(255, 255, 255, a);
    this.p5.circle(this.pos.x, this.pos.y, this.size);
  }
}

const HeroSketch = () => {
  const bokehsRef = useRef([]);
  const particlesRef = useRef([]);
  const agentsRef = useRef([]);
  const agentImagesRef = useRef({});
  const baseUrl = import.meta.env.BASE_URL;
  
  const imgPaths = {
    interviewer: `${baseUrl}agents/访谈猿interviewer-头像光圈.png`,
    summary: `${baseUrl}agents/总结蜂summary-头像光圈.png`,
    judge: `${baseUrl}agents/审判鹳judge-头像光圈.png`,
    analyst: `${baseUrl}agents/分析狮analyst-头像光圈.png`,
    architect: `${baseUrl}agents/方案狸architect-头像光圈.png`,
  };

  const setup = (p5, canvasParentRef) => {
    const bokehs = bokehsRef.current;
    const particles = particlesRef.current;
    const agents = agentsRef.current;
    const agentImages = agentImagesRef.current;
    const parent = canvasParentRef.parentElement;
    const w = parent ? parent.offsetWidth : window.innerWidth;
    const h = parent ? parent.offsetHeight : window.innerHeight;
    
    p5.createCanvas(w, h).parent(canvasParentRef);

    agents.length = 0;
    bokehs.length = 0;
    particles.length = 0;
    agentImages.interviewer = p5.loadImage(imgPaths.interviewer);
    agentImages.summary = p5.loadImage(imgPaths.summary);
    agentImages.judge = p5.loadImage(imgPaths.judge);
    agentImages.analyst = p5.loadImage(imgPaths.analyst);
    agentImages.architect = p5.loadImage(imgPaths.architect);

    for (let i = 0; i < 12; i++) bokehs.push(new Bokeh(p5, 'warm'));
    for (let i = 0; i < 8; i++) bokehs.push(new Bokeh(p5, 'cool'));

    for (let i = 0; i < 50; i++) particles.push(new Particle(p5));

    initAgents(p5, w, h);
  };

  const draw = (p5) => {
    const bokehs = bokehsRef.current;
    const particles = particlesRef.current;
    const agents = agentsRef.current;
    const agentImages = agentImagesRef.current;
    p5.clear();
    
    p5.blendMode(p5.ADD);
    for (let b of bokehs) {
      b.update();
      b.display();
    }
    
    p5.blendMode(p5.BLEND);
    for (let p of particles) {
      p.update();
      p.display();
    }

    if (agentImages.interviewer && agentImages.interviewer.width > 0 && agents.length === 0) {
       initAgents(p5, p5.width, p5.height);
    }
    
    if (agents.length > 0) {
        for (let agent of agents) {
            agent.update();
            agent.display();
        }
    }
  };

  const windowResized = (p5) => {
    const parent = p5.canvas.parentElement;
    if(parent) {
        p5.resizeCanvas(parent.offsetWidth, parent.offsetHeight);
        initAgents(p5, parent.offsetWidth, parent.offsetHeight);
    }
  };

  function initAgents(p5, w, h) {
    const agents = agentsRef.current;
    const agentImages = agentImagesRef.current;
    agents.length = 0;
    
    if(agentImages.interviewer) agents.push(new Agent(p5, agentImages.interviewer, w * 0.7, h * 0.45, 240));
    
    if(agentImages.summary) agents.push(new Agent(p5, agentImages.summary, w * 0.55, h * 0.25, 140));
    
    if(agentImages.judge) agents.push(new Agent(p5, agentImages.judge, w * 0.6, h * 0.65, 180));
    
    if(agentImages.analyst) agents.push(new Agent(p5, agentImages.analyst, w * 0.85, h * 0.3, 180));
    
    if(agentImages.architect) agents.push(new Agent(p5, agentImages.architect, w * 0.8, h * 0.75, 130));
  }

  return <Sketch setup={setup} draw={draw} windowResized={windowResized} className="absolute inset-0 z-0" />;
};

export default HeroSketch;
