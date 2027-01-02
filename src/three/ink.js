import { Color, DoubleSide, EdgesGeometry, FrontSide, BackSide, Group, LineBasicMaterial, LineSegments, Mesh, ShaderMaterial, Vector3 } from 'three'

// Two-ink printing for 3D. Shade is never a gradient: it is a line screen,
// cut into a few steps, drawn in one ink on one paper.
export function createPress(paper, ink) {
  const shared = {
    uPaper: { value: new Color(paper) },
    uInk: { value: new Color(ink) },
    uLight: { value: new Vector3(-0.55, 0.75, 0.6).normalize() },
    uPitch: { value: 6 },
    // Distance fades in steps towards uHaze: 1 is bare paper, 0 is solid ink
    uHaze: { value: 1 },
    uHazeNear: { value: 20 },
    uHazeFar: { value: 110 },
  }
  const line = new LineBasicMaterial({ color: shared.uInk.value })
  const disposables = [line]

  function material(tone, { side = FrontSide, haze = true } = {}) {
    const m = new ShaderMaterial({
      side,
      uniforms: { ...shared, uTone: { value: tone }, uHazeOn: { value: haze ? 1 : 0 } },
      vertexShader: `
        varying vec3 vN; varying float vDepth;
        void main() {
          vN = mat3(modelMatrix) * normal;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vDepth = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform vec3 uPaper, uInk, uLight;
        uniform float uTone, uPitch, uHaze, uHazeNear, uHazeFar, uHazeOn;
        varying vec3 vN; varying float vDepth;
        void main() {
          vec3 n = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0);
          float v = uTone * (0.45 + 0.75 * max(dot(n, uLight), 0.0));
          float h = clamp((vDepth - uHazeNear) / (uHazeFar - uHazeNear), 0.0, 1.0) * uHazeOn;
          v = mix(v, uHaze, floor(h * 5.0) / 5.0);
          float cover = clamp((0.86 - v) / 0.62, 0.0, 1.0);
          cover = floor(cover * 5.0 + 0.5) / 5.0;
          float s = abs(fract((gl_FragCoord.x + gl_FragCoord.y) / uPitch) - 0.5) * 2.0;
          float aa = 1.6 / uPitch;
          float inked = smoothstep(cover + aa, cover - aa, s);
          if (cover <= 0.01) inked = 0.0;
          if (cover >= 0.99) inked = 1.0;
          gl_FragColor = vec4(mix(uPaper, uInk, inked), 1.0);
          #include <colorspace_fragment>
        }`,
    })
    disposables.push(m)
    return m
  }

  // A thin printed contour around rounded shapes
  function contour(width, useInk = true) {
    const m = new ShaderMaterial({
      side: BackSide,
      uniforms: { uC: useInk ? shared.uInk : shared.uPaper, uW: { value: width } },
      vertexShader: `uniform float uW; void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normalize(normal) * uW, 1.0); }`,
      fragmentShader: `uniform vec3 uC; void main() { gl_FragColor = vec4(uC, 1.0);
        #include <colorspace_fragment>
      }`,
    })
    disposables.push(m)
    return m
  }

  // A mesh with its hard edges ruled in ink
  function block(geometry, mat) {
    const g = new Group()
    g.add(new Mesh(geometry, mat), new LineSegments(new EdgesGeometry(geometry, 28), line))
    return g
  }

  return { shared, material, contour, block, line, DoubleSide, dispose: () => disposables.forEach((d) => d.dispose()) }
}

export function disposeScene(scene) {
  scene.traverse((o) => o.geometry?.dispose())
}
