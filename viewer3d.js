(function () {
  "use strict";
        function createMaterials() {
            return {
                titanium: new THREE.MeshStandardMaterial({ color: 0xb8c4d0, metalness: 0.78, roughness: 0.26 }),
                roxolid: new THREE.MeshStandardMaterial({ color: 0xd0dae5, metalness: 0.85, roughness: 0.2 }),
                goldHex: new THREE.MeshStandardMaterial({ color: 0xc9a24b, metalness: 0.75, roughness: 0.28 }),
                tealAccent: new THREE.MeshStandardMaterial({ color: 0xe0764a, metalness: 0.35, roughness: 0.35, emissive: 0x8a3414, emissiveIntensity: 0.22 }),
                crown: new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.05, roughness: 0.22 }),
                corticalBone: new THREE.MeshStandardMaterial({ color: 0xd6b48a, roughness: 0.65, transparent: true, opacity: 0.45 }),
                trabecularBone: new THREE.MeshStandardMaterial({ color: 0xb07d56, roughness: 0.8, transparent: true, opacity: 0.32 }),
                gingiva: new THREE.MeshStandardMaterial({ color: 0xe87996, roughness: 0.55, transparent: true, opacity: 0.52 }),
                sinusBlue: new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, transparent: true, opacity: 0.48 }),
                nerveAmber: new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.35, roughness: 0.35 })
            };
        }

        function buildThreadedFixture(mats, opts = {}) {
            const group = new THREE.Group();
            const topR = opts.topR ?? 0.36;
            const botR = opts.botR ?? 0.24;
            const height = opts.height ?? 1.85;
            const threads = opts.threads ?? 10;
            const mat = opts.mat || mats.titanium;

            const coreGeo = new THREE.CylinderGeometry(topR * 0.86, botR * 0.82, height, 32);
            group.add(new THREE.Mesh(coreGeo, mat));

            const collarGeo = new THREE.CylinderGeometry(topR * 1.03, topR * 0.96, 0.22, 32);
            const collar = new THREE.Mesh(collarGeo, opts.collarMat || mat);
            collar.position.y = height / 2 + 0.08;
            group.add(collar);

            if (!opts.threadless) {
                for (let i = 0; i < threads; i++) {
                    const t = i / (threads - 1);
                    const y = (height / 2 - 0.18) - t * (height - 0.34);
                    const r = topR + (botR - topR) * t;
                    const ringGeo = new THREE.TorusGeometry(r, 0.036, 12, 36);
                    const ring = new THREE.Mesh(ringGeo, mat);
                    ring.rotation.x = Math.PI / 2 + 0.08;
                    ring.position.y = y;
                    group.add(ring);
                }
            } else {
                const porousGeo = new THREE.CylinderGeometry(topR * 0.96, botR * 0.94, height * 0.55, 24, 6, true);
                const porousWire = new THREE.Mesh(porousGeo, new THREE.MeshBasicMaterial({ color: 0xe0764a, wireframe: true }));
                porousWire.position.y = -0.05;
                group.add(porousWire);
            }

            const apex = new THREE.Mesh(new THREE.SphereGeometry(botR * 0.82, 24, 16), mat);
            apex.position.y = -height / 2;
            group.add(apex);

            return group;
        }

        function buildAbutment(mats, matOverride) {
            const g = new THREE.Group();
            const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.22, 24), mats.goldHex);
            base.position.y = -0.18;
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 0.55, 28), matOverride || mats.titanium);
            post.position.y = 0.18;
            g.add(base, post);
            return g;
        }

        function buildCrown(mats) {
            const g = new THREE.Group();
            const body = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.44, 0.72, 28), mats.crown);
            const top = new THREE.Mesh(new THREE.SphereGeometry(0.54, 28, 18), mats.crown);
            top.scale.set(1, 0.42, 0.9);
            top.position.y = 0.32;
            g.add(body, top);
            return g;
        }

        function buildBoneBlock(mats, width = 2.6, height = 1.9, depth = 1.5) {
            const g = new THREE.Group();
            const bone = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), mats.corticalBone);
            bone.position.y = -0.25;
            const gum = new THREE.Mesh(new THREE.BoxGeometry(width + 0.04, 0.34, depth + 0.04), mats.gingiva);
            gum.position.y = height / 2 - 0.08;
            const wire = new THREE.LineSegments(
                new THREE.EdgesGeometry(new THREE.BoxGeometry(width, height, depth)),
                new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.35 })
            );
            wire.position.y = -0.25;
            g.add(bone, gum, wire);
            return g;
        }

        function buildSceneForModel(modelId) {
            const mats = createMaterials();
            const root = new THREE.Group();

            switch (modelId) {
                case "b_t1": {
                    const fixture = buildThreadedFixture(mats, { height: 1.5 });
                    fixture.position.y = -0.95;
                    const abutment = buildAbutment(mats);
                    abutment.position.y = 0.25;
                    const crown = buildCrown(mats);
                    crown.position.y = 1.15;
                    root.add(fixture, abutment, crown);
                    break;
                }
                case "b_t2": {
                    const bone = buildBoneBlock(mats, 2.8, 1.9, 1.6);
                    const innerGrid = new THREE.Mesh(
                        new THREE.BoxGeometry(2.4, 1.5, 1.2),
                        new THREE.MeshBasicMaterial({ color: 0xd97706, wireframe: true, transparent: true, opacity: 0.25 })
                    );
                    innerGrid.position.y = -0.25;
                    const fixture = buildThreadedFixture(mats, { height: 1.55 });
                    fixture.position.y = -0.15;
                    const crown = buildCrown(mats);
                    crown.position.y = 1.12;
                    root.add(bone, innerGrid, fixture, crown);
                    break;
                }
                case "b_t3": {
                    const bone = buildBoneBlock(mats, 3.0, 2.1, 1.5);
                    const sinus = new THREE.Mesh(new THREE.SphereGeometry(0.68, 24, 18), mats.sinusBlue);
                    sinus.position.set(0.75, 0.45, 0);
                    const nerve = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 3.2, 18), mats.nerveAmber);
                    nerve.rotation.z = Math.PI / 2;
                    nerve.position.set(0, -0.92, 0.1);
                    const fixture = buildThreadedFixture(mats, { height: 1.35, topR: 0.34, botR: 0.22 });
                    fixture.position.set(-0.35, 0.05, 0);
                    const safetyRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.025, 12, 32), mats.tealAccent);
                    safetyRing.rotation.x = Math.PI / 2;
                    safetyRing.position.set(-0.35, -0.68, 0);
                    root.add(bone, sinus, nerve, fixture, safetyRing);
                    break;
                }
                case "b_t4": {
                    const fixture = buildThreadedFixture(mats, { height: 1.85 });
                    for (let i = 0; i < 6; i++) {
                        const halo = new THREE.Mesh(new THREE.TorusGeometry(0.45 - i * 0.02, 0.022, 10, 32), mats.tealAccent);
                        halo.rotation.x = Math.PI / 2;
                        halo.position.y = 0.55 - i * 0.24;
                        root.add(halo);
                    }
                    root.add(fixture);
                    break;
                }
                case "c0_t1": {
                    const bone = buildBoneBlock(mats, 2.6, 1.95, 1.5);
                    const fixture = buildThreadedFixture(mats, { height: 1.65 });
                    fixture.position.y = -0.15;
                    const crown = buildCrown(mats);
                    crown.position.y = 1.15;
                    root.add(bone, fixture, crown);
                    break;
                }
                case "c0_t2": {
                    const resorbedRidge = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.75, 0.95, 2.8, 24, 1, false, 0, Math.PI),
                        mats.corticalBone
                    );
                    resorbedRidge.rotation.z = Math.PI / 2;
                    resorbedRidge.rotation.y = Math.PI / 2;
                    resorbedRidge.position.y = -0.55;

                    const cageArch = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.055, 12, 32, Math.PI), mats.roxolid);
                    cageArch.position.set(0, -0.52, -0.55);
                    const cageArch2 = cageArch.clone();
                    cageArch2.position.z = 0.55;

                    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 1.45), mats.roxolid);
                    strap.position.set(0, 0.34, 0);

                    const post1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.65, 20), mats.tealAccent);
                    post1.position.set(0, 0.65, -0.45);
                    const post2 = post1.clone();
                    post2.position.set(0, 0.65, 0.45);

                    root.add(resorbedRidge, cageArch, cageArch2, strap, post1, post2);
                    break;
                }
                case "c0_t3": {
                    const maxilla = buildBoneBlock(mats, 3.3, 1.6, 1.5);
                    const sinusL = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 16), mats.sinusBlue);
                    sinusL.position.set(-0.55, 0.15, 0);
                    const sinusR = sinusL.clone();
                    sinusR.position.set(0.55, 0.15, 0);

                    const imp1 = buildThreadedFixture(mats, { height: 2.15, topR: 0.24, botR: 0.16 });
                    imp1.rotation.z = 0.48;
                    imp1.position.set(-1.05, 0.05, 0);

                    const imp2 = buildThreadedFixture(mats, { height: 1.55, topR: 0.24, botR: 0.16 });
                    imp2.position.set(-0.28, -0.1, 0);

                    const imp3 = buildThreadedFixture(mats, { height: 1.55, topR: 0.24, botR: 0.16 });
                    imp3.position.set(0.28, -0.1, 0);

                    const imp4 = buildThreadedFixture(mats, { height: 2.15, topR: 0.24, botR: 0.16 });
                    imp4.rotation.z = -0.48;
                    imp4.position.set(1.05, 0.05, 0);

                    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.22, 0.34), mats.crown);
                    bar.position.y = 0.92;

                    root.add(maxilla, sinusL, sinusR, imp1, imp2, imp3, imp4, bar);
                    break;
                }
                case "c1_t1": {
                    root.add(buildThreadedFixture(mats, { topR: 0.48, botR: 0.17, height: 2.1, threads: 12, collarMat: mats.tealAccent }));
                    break;
                }
                case "c1_t2": {
                    root.add(buildThreadedFixture(mats, { topR: 0.38, botR: 0.38, height: 2.1, threads: 12, collarMat: mats.tealAccent }));
                    break;
                }
                case "c1_t3": {
                    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.95, 32), mats.tealAccent);
                    upper.position.y = 0.52;
                    const lower = buildThreadedFixture(mats, { topR: 0.4, botR: 0.18, height: 1.25, threads: 7 });
                    lower.position.y = -0.48;
                    root.add(upper, lower);
                    break;
                }
                case "c1_t4": {
                    root.add(buildThreadedFixture(mats, { topR: 0.38, botR: 0.28, height: 2.0, threadless: true, mat: mats.crown, collarMat: mats.tealAccent }));
                    break;
                }
                case "c1_t5": {
                    const shortImp = buildThreadedFixture(mats, { topR: 0.48, botR: 0.42, height: 0.95, threads: 5, collarMat: mats.tealAccent });
                    shortImp.position.set(-0.75, -0.35, 0);
                    const miniImp = buildThreadedFixture(mats, { topR: 0.2, botR: 0.14, height: 2.1, threads: 12, collarMat: mats.goldHex });
                    miniImp.position.set(0.75, 0, 0);
                    root.add(shortImp, miniImp);
                    break;
                }
                case "c2_t1": {
                    const mono = buildThreadedFixture(mats, { height: 1.5, topR: 0.32, botR: 0.22 });
                    mono.position.set(-0.85, -0.35, 0);
                    const monoHead = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.72, 24), mats.titanium);
                    monoHead.position.set(-0.85, 0.78, 0);

                    const modFix = buildThreadedFixture(mats, { height: 1.5, topR: 0.34, botR: 0.22 });
                    modFix.position.set(0.85, -0.45, 0);
                    const modAbut = buildAbutment(mats, mats.tealAccent);
                    modAbut.position.set(0.85, 0.72, 0);

                    root.add(mono, monoHead, modFix, modAbut);
                    break;
                }
                case "c2_t2": {
                    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.56, 1.15, 36, 1, true), mats.titanium);
                    collar.position.y = -0.35;
                    const innerSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.5, 0.85, 32), mats.tealAccent);
                    innerSeat.position.y = -0.22;
                    const hexBolt = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.65, 6), mats.goldHex);
                    hexBolt.position.y = 0.65;
                    root.add(collar, innerSeat, hexBolt);
                    break;
                }
                case "c2_t3":
                default: {
                    const slactive = buildThreadedFixture(mats, { topR: 0.42, botR: 0.2, height: 1.95, threads: 11, mat: mats.roxolid, collarMat: mats.tealAccent });
                    slactive.position.y = -0.25;
                    const abut = buildAbutment(mats, mats.roxolid);
                    abut.position.y = 0.92;
                    root.add(slactive, abut);
                    break;
                }
            }

            return root;
        }


  function create() {
    let renderer = null, scene = null, camera = null, modelGroup = null;
    let rafId = 0, running = false, visible = true;
    let isDragging = false, autoRotate = true;
    let prevX = 0, prevY = 0, rotX = 0.22, rotY = -0.45, zoomDist = 5.4;
    let cleanups = [];
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function stop() { running = false; if (rafId) cancelAnimationFrame(rafId); rafId = 0; }
    function start() {
      if (running || !renderer) return;
      running = true;
      const tick = () => {
        if (!running) return;
        rafId = requestAnimationFrame(tick);
        if (document.hidden || !visible) return;
        if (autoRotate && !isDragging && !reduceMotion) rotY += 0.006;
        if (modelGroup) { modelGroup.rotation.x = rotX; modelGroup.rotation.y = rotY; }
        renderer.render(scene, camera);
      };
      tick();
    }

    function cleanup() {
      stop();
      cleanups.forEach((fn) => { try { fn(); } catch (_) {} });
      cleanups = [];
      if (renderer) { renderer.dispose(); renderer = null; }
      scene = camera = modelGroup = null;
    }

    function mount(container, modelId, dict, opts) {
      cleanup();
      if (!container) return;
      opts = opts || {};
      container.innerHTML = opts.bare ? "" : `
        <button type="button" class="stage-reset" data-action="reset">${dict.reset3dBtn}</button>
        <span class="stage-hint">${dict.drag3dHint}</span>`;

      if (typeof THREE === "undefined") {
        container.insertAdjacentHTML("beforeend", `<p class="stage-fallback">${dict.view3dUnavailable}</p>`);
        return;
      }
      try {
        const width = container.clientWidth || 560;
        const height = container.clientHeight || 300;
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
        zoomDist = opts.zoom || 5.4;
        camera.position.set(0, 0.25, zoomDist);
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.domElement.setAttribute("aria-hidden", "true");
        container.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0xffffff, 0.72));
        const key = new THREE.DirectionalLight(0xffffff, 1.05); key.position.set(4, 6, 5);
        const rim = new THREE.DirectionalLight(0xe0764a, 0.6); rim.position.set(-4, -2, -4);
        scene.add(key, rim);
        if (!opts.bare) {
          const grid = new THREE.GridHelper(4.4, 12, 0x2c3d50, 0x182535);
          grid.position.y = -1.45;
          scene.add(grid);
        }
        modelGroup = buildSceneForModel(modelId);
        scene.add(modelGroup);
        rotX = 0.22; rotY = -0.45; autoRotate = true;

        const down = (e) => { isDragging = true; autoRotate = false; prevX = e.clientX; prevY = e.clientY; };
        const move = (e) => {
          if (!isDragging) return;
          rotY += (e.clientX - prevX) * 0.012;
          rotX = Math.max(-1.1, Math.min(1.1, rotX + (e.clientY - prevY) * 0.01));
          prevX = e.clientX; prevY = e.clientY;
        };
        const up = () => { isDragging = false; };
        const wheel = (e) => {
          e.preventDefault();
          zoomDist = Math.max(3.3, Math.min(8.2, zoomDist + e.deltaY * 0.004));
          if (camera) camera.position.z = zoomDist;
        };
        const keys = (e) => {
          const step = 0.12;
          if (e.key === "ArrowLeft") rotY -= step; else if (e.key === "ArrowRight") rotY += step;
          else if (e.key === "ArrowUp") rotX = Math.max(-1.1, rotX - step);
          else if (e.key === "ArrowDown") rotX = Math.min(1.1, rotX + step);
          else return;
          autoRotate = false; e.preventDefault();
        };
        container.addEventListener("pointerdown", down);
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
        container.addEventListener("wheel", wheel, { passive: false });
        container.addEventListener("keydown", keys);
        cleanups.push(() => {
          container.removeEventListener("pointerdown", down);
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
          container.removeEventListener("wheel", wheel);
          container.removeEventListener("keydown", keys);
        });

        const resetBtn = container.querySelector('[data-action="reset"]');
        if (resetBtn) {
          const onReset = (e) => {
            e.stopPropagation();
            rotX = 0.22; rotY = -0.45; zoomDist = opts.zoom || 5.4; autoRotate = true;
            if (camera) camera.position.z = zoomDist;
          };
          resetBtn.addEventListener("click", onReset);
          resetBtn.addEventListener("pointerdown", (e) => e.stopPropagation());
        }

        const ro = new ResizeObserver(() => {
          if (!renderer) return;
          const w = container.clientWidth, h = container.clientHeight;
          if (w > 0 && h > 0) { camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h); }
        });
        ro.observe(container);
        cleanups.push(() => ro.disconnect());

        const io = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; });
        io.observe(container);
        cleanups.push(() => io.disconnect());

        // Tek kare hemen çiz (hareket azaltma açıkken de görüntü olsun)
        modelGroup.rotation.x = rotX; modelGroup.rotation.y = rotY;
        renderer.render(scene, camera);
        start();
      } catch (err) {
        console.warn("3D viewer fallback:", err);
        cleanup();
        container.insertAdjacentHTML("beforeend", `<p class="stage-fallback">${dict.view3dUnavailable}</p>`);
      }
    }
    return { mount, cleanup };
  }

  window.Card3DViewer = { create };
})();
