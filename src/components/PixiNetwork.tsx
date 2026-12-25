import { useEffect, useRef } from 'react';
import { layers } from '../lib/content';

type Props = {
  selectedId: string;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
};

export default function PixiNetwork({ selectedId, onSelect, reducedMotion }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef(selectedId);
  const selectRef = useRef(onSelect);
  selectedRef.current = selectedId;
  selectRef.current = onSelect;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let destroyed = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      try {
        const PIXI = await import('pixi.js');
        if (destroyed) return;
        const app = new PIXI.Application();
        await app.init({
          resizeTo: host,
          backgroundAlpha: 0,
          antialias: true,
          autoDensity: true,
          resolution: Math.min(window.devicePixelRatio || 1, 2),
          powerPreference: 'high-performance',
        });
        if (destroyed) {
          app.destroy(true, { children: true });
          return;
        }
        app.canvas.setAttribute('aria-hidden', 'true');
        app.canvas.style.width = '100%';
        app.canvas.style.height = '100%';
        app.canvas.style.display = 'block';
        host.appendChild(app.canvas);
        host.dataset.pixi = 'ready';

        const world = new PIXI.Container();
        world.sortableChildren = true;
        app.stage.addChild(world);

        const glowTexture = (() => {
          const g = new PIXI.Graphics().circle(32, 32, 30).fill({ color: 0xffffff, alpha: 0.9 });
          const texture = app.renderer.generateTexture(g);
          g.destroy();
          return texture;
        })();

        const grid = new PIXI.Graphics();
        grid.zIndex = 0;
        world.addChild(grid);
        const links = new PIXI.Graphics();
        links.zIndex = 1;
        links.blendMode = 'add';
        world.addChild(links);
        const pulseLayer = new PIXI.Container();
        pulseLayer.zIndex = 3;
        world.addChild(pulseLayer);
        const nodeLayer = new PIXI.Container();
        nodeLayer.zIndex = 4;
        nodeLayer.sortableChildren = true;
        world.addChild(nodeLayer);

        const mask = new PIXI.Graphics();
        world.mask = mask;
        world.addChild(mask);

        const blur = new PIXI.BlurFilter({ strength: 7, quality: 2 });
        const colour = new PIXI.ColorMatrixFilter();
        colour.saturate(0.25, false);
        if (app.renderer.type !== PIXI.RendererType.CANVAS) pulseLayer.filters = [blur, colour];

        type NodeView = {
          id: string;
          container: InstanceType<typeof PIXI.Container>;
          ring: InstanceType<typeof PIXI.Graphics>;
          core: InstanceType<typeof PIXI.Graphics>;
          label: InstanceType<typeof PIXI.Text>;
          glow: InstanceType<typeof PIXI.Sprite>;
          baseX: number;
          baseY: number;
          phase: number;
        };

        const nodes: NodeView[] = layers.map((layer, index) => {
          const container = new PIXI.Container();
          container.eventMode = 'static';
          container.cursor = 'pointer';
          container.hitArea = new PIXI.Circle(0, 0, 42);
          container.zIndex = index + 1;

          const glow = new PIXI.Sprite(glowTexture);
          glow.anchor.set(0.5);
          glow.width = 74;
          glow.height = 74;
          glow.alpha = 0.09;
          glow.tint = layer.color;
          glow.blendMode = 'add';

          const ring = new PIXI.Graphics();
          const core = new PIXI.Graphics();
          const label = new PIXI.Text({
            text: layer.name.replace(' layer', '').toUpperCase(),
            style: new PIXI.TextStyle({
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: 10,
              letterSpacing: 1.4,
              fill: 0xf7f3ea,
              align: 'center',
            }),
          });
          label.anchor.set(0.5, 0);
          label.position.set(0, 34);
          label.alpha = 0.86;

          container.addChild(glow, ring, core, label);
          container.on('pointertap', () => selectRef.current(layer.id));
          container.on('pointerover', () => {
            container.scale.set(1.08);
            glow.alpha = 0.28;
          });
          container.on('pointerout', () => {
            container.scale.set(1);
            glow.alpha = selectedRef.current === layer.id ? 0.24 : 0.09;
          });
          nodeLayer.addChild(container);
          return { id: layer.id, container, ring, core, label, glow, baseX: 0, baseY: 0, phase: index * 1.37 };
        });

        const pulses = Array.from({ length: 18 }, (_, index) => {
          const sprite = new PIXI.Sprite(glowTexture);
          sprite.anchor.set(0.5);
          sprite.width = index % 3 === 0 ? 18 : 11;
          sprite.height = sprite.width;
          sprite.alpha = 0.55;
          sprite.blendMode = 'add';
          sprite.tint = layers[index % layers.length].color;
          pulseLayer.addChild(sprite);
          return { sprite, offset: index / 18, speed: 0.035 + (index % 5) * 0.006 };
        });

        const pointer = { x: -9999, y: -9999, active: false };
        app.stage.eventMode = 'static';
        app.stage.hitArea = app.screen;
        app.stage.on('pointermove', (event: { global: { x: number; y: number } }) => {
          pointer.x = event.global.x;
          pointer.y = event.global.y;
          pointer.active = true;
        });
        app.stage.on('pointerleave', () => { pointer.active = false; });

        const layout = () => {
          const width = Math.max(host.clientWidth, 280);
          const height = Math.max(host.clientHeight, 300);
          mask.clear().roundRect(0, 0, width, height, 24).fill(0xffffff);
          grid.clear();
          for (let x = 24; x < width; x += 42) grid.moveTo(x, 0).lineTo(x, height);
          for (let y = 24; y < height; y += 42) grid.moveTo(0, y).lineTo(width, y);
          grid.stroke({ color: 0xf7f3ea, alpha: 0.055, width: 1 });

          const compact = width < 520;
          const positions = compact
            ? [[0.22, 0.14], [0.78, 0.27], [0.28, 0.47], [0.76, 0.65], [0.4, 0.86]]
            : [[0.14, 0.68], [0.34, 0.34], [0.54, 0.62], [0.73, 0.3], [0.89, 0.58]];
          nodes.forEach((node, index) => {
            node.baseX = positions[index][0] * width;
            node.baseY = positions[index][1] * height;
            node.container.position.set(node.baseX, node.baseY);
            node.label.style.fontSize = compact ? 9 : 10;
          });
        };

        const draw = (time: number) => {
          const selectedIndex = Math.max(0, layers.findIndex((layer) => layer.id === selectedRef.current));
          links.clear();
          nodes.forEach((node, index) => {
            const drift = reducedMotion ? 0 : Math.sin(time * 0.0011 + node.phase) * 5;
            const dx = pointer.active ? pointer.x - node.baseX : 9999;
            const dy = pointer.active ? pointer.y - node.baseY : 9999;
            const distance = Math.hypot(dx, dy);
            const pull = pointer.active && distance < 150 ? (150 - distance) / 150 * 10 : 0;
            node.container.position.set(
              node.baseX + (distance ? dx / distance * pull : 0),
              node.baseY + drift + (distance ? dy / distance * pull : 0),
            );
            node.container.rotation = reducedMotion ? 0 : Math.sin(time * 0.0007 + node.phase) * 0.035;
            const selected = index === selectedIndex;
            const pulse = reducedMotion ? 1 : 1 + Math.sin(time * 0.003 + node.phase) * 0.08;
            node.ring.clear()
              .circle(0, 0, selected ? 29 * pulse : 23)
              .stroke({ color: layers[index].color, alpha: selected ? 0.95 : 0.42, width: selected ? 2.4 : 1.4 })
              .circle(0, 0, selected ? 38 : 31)
              .stroke({ color: layers[index].color, alpha: selected ? 0.28 : 0.1, width: 1 });
            node.core.clear()
              .circle(0, 0, selected ? 13 : 10)
              .fill({ color: layers[index].color, alpha: 1 })
              .circle(-3, -3, 3)
              .fill({ color: 0xffffff, alpha: 0.85 });
            node.glow.alpha = selected ? 0.24 : 0.09;
            node.label.alpha = selected ? 1 : 0.72;
            if (index > 0) {
              const previous = nodes[index - 1].container.position;
              const current = node.container.position;
              links.moveTo(previous.x, previous.y)
                .quadraticCurveTo((previous.x + current.x) / 2, Math.min(previous.y, current.y) - 34, current.x, current.y)
                .stroke({ color: layers[index].color, alpha: index <= selectedIndex ? 0.72 : 0.28, width: index <= selectedIndex ? 2.2 : 1.3 });
            }
          });

          pulses.forEach((pulse, index) => {
            const progress = reducedMotion ? pulse.offset : (pulse.offset + time * 0.00001 * pulse.speed * 100) % 1;
            const segmentFloat = progress * (nodes.length - 1);
            const segment = Math.min(nodes.length - 2, Math.floor(segmentFloat));
            const local = segmentFloat - segment;
            const a = nodes[segment].container.position;
            const b = nodes[segment + 1].container.position;
            const cx = (a.x + b.x) / 2;
            const cy = Math.min(a.y, b.y) - 34;
            const inv = 1 - local;
            pulse.sprite.position.set(
              inv * inv * a.x + 2 * inv * local * cx + local * local * b.x,
              inv * inv * a.y + 2 * inv * local * cy + local * local * b.y,
            );
            pulse.sprite.rotation = time * 0.001 + index;
            pulse.sprite.alpha = reducedMotion ? 0.35 : 0.35 + Math.sin(time * 0.004 + index) * 0.18;
          });
        };

        layout();
        draw(0);
        const resizeObserver = new ResizeObserver(() => {
          app.stage.hitArea = app.screen;
          layout();
          draw(performance.now());
        });
        resizeObserver.observe(host);

        let visible = true;
        const intersection = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          if (visible && !reducedMotion) app.ticker.start();
          else app.ticker.stop();
        }, { threshold: 0.05 });
        intersection.observe(host);

        app.ticker.maxFPS = 45;
        const tick = () => { if (visible) draw(performance.now()); };
        if (!reducedMotion) app.ticker.add(tick);
        else app.ticker.stop();

        cleanup = () => {
          resizeObserver.disconnect();
          intersection.disconnect();
          app.ticker.remove(tick);
          glowTexture.destroy(true);
          app.destroy(true, { children: true, texture: true });
        };
      } catch {
        host.dataset.pixi = 'fallback';
      }
    };

    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 900 }) : window.setTimeout(start, 80);
    return () => {
      destroyed = true;
      if (window.cancelIdleCallback && typeof idle === 'number') window.cancelIdleCallback(idle);
      else window.clearTimeout(idle as number);
      cleanup?.();
    };
  }, [reducedMotion]);

  return (
    <div className="pixi-host" ref={hostRef} role="img" aria-label="Interactive diagram of the five MIHORA Tech engineering layers. Use the layer buttons beside the diagram for the same information.">
      <svg className="pixi-fallback" viewBox="0 0 640 420" aria-hidden="true">
        <path d="M80 300 C170 150 250 330 340 190 S520 150 575 250" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="7 9" />
        {layers.map((layer, index) => {
          const points = [[80, 300], [205, 190], [340, 270], [465, 150], [575, 250]];
          const [x, y] = points[index];
          return (
            <g key={layer.id}>
              <circle cx={x} cy={y} r={selectedId === layer.id ? 28 : 21} fill="none" stroke={layer.color} strokeWidth="2" />
              <circle cx={x} cy={y} r="10" fill={layer.color} />
              <text x={x} y={y + 48} textAnchor="middle" fill="#f7f3ea" fontSize="11" letterSpacing="1.5">{layer.name.replace(' layer', '').toUpperCase()}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
