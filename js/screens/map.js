/* ==========================================================================
   Learning Language - Duolingo-Style Floating Node Popover Overworld Map View
   Direct Level Play Action (No Mascot, No Study Rule Button)
   ========================================================================== */

import { SFX } from '../utils/sfx.js';
import { Progress } from '../engine/progress.js';
import { Icons } from '../utils/icons.js';

export const MapScreen = {
  render(container, router, data) {
    const profile = Progress.getProfile();
    const lessons = data.lessons;

    // Dynamically calculate node centers for N lessons on a wavy S-curve
    const nodeCenters = lessons.map((_, idx) => {
      const cx = 120 + idx * 200;
      const cy = idx % 2 === 0 ? 150 : 230;
      return { cx, cy };
    });

    const stageWidth = Math.max(1240, lessons.length * 200 + 40);

    // Build mathematically perfect S-curve path string dynamically
    let pathD = nodeCenters.length > 0 ? `M ${nodeCenters[0].cx} ${nodeCenters[0].cy}` : '';
    for (let i = 0; i < nodeCenters.length - 1; i++) {
      const p1 = nodeCenters[i];
      const p2 = nodeCenters[i + 1];
      const midX = p1.cx + (p2.cx - p1.cx) / 2;
      pathD += ` C ${midX} ${p1.cy}, ${midX} ${p2.cy}, ${p2.cx} ${p2.cy}`;
    }

    container.innerHTML = `
      <div class="screen">
        
        <header class="screen-head">
          <button id="btn-home" class="icon-btn" aria-label="Home">${Icons.back()}</button>
          <h1>World map</h1>
        </header>

        <!-- Horizontal Overworld Map Canvas -->
        <div class="map-viewport" id="map-viewport">
          <div class="map-stage" id="map-stage" style="width: ${stageWidth}px;">
            
            <!-- Dynamic SVG Path Connecting Line -->
            <svg class="map-svg" viewBox="0 0 ${stageWidth} 380">
              <path class="map-path" d="${pathD}" fill="none"/>
            </svg>

            <!-- Map Nodes -->
            ${lessons.map((lesson, idx) => {
              const isCompleted = profile.completed_lessons.includes(lesson.id);
              const isUnlocked = Progress.isLessonUnlocked(lesson.id, lessons);
              const isActive = isUnlocked && !isCompleted;
              const center = nodeCenters[idx];

              let nodeClass = 'locked';
              let icon = Icons.lock(18);
              if (isCompleted) {
                nodeClass = 'completed';
                icon = Icons.check(24);
              } else if (isActive) {
                nodeClass = 'active';
                icon = idx + 1;
              }

              return `
                <button class="map-node ${nodeClass}" data-lesson-id="${lesson.id}" data-node-idx="${idx}"
                     aria-label="Level ${idx + 1}, ${lesson.title}, ${isCompleted ? 'completed' : (isActive ? 'ready' : 'locked')}"
                     style="left: ${center.cx - 32}px; top: ${center.cy - 32}px;">
                  ${icon}
                  <span class="node-label">${lesson.title}</span>
                </button>
              `;
            }).join('')}

            <!-- Floating Duolingo-style Popover Container -->
            <div id="node-popover-container"></div>

          </div>
        </div>

      </div>
    `;

    container.querySelector('#btn-home').addEventListener('click', () => {
      SFX.playClick();
      router.navigate('home');
    });

    const popoverContainer = container.querySelector('#node-popover-container');

    const closePopover = () => {
      popoverContainer.innerHTML = '';
    };

    const openPopoverForLesson = (lesson, idx) => {
      const isCompleted = profile.completed_lessons.includes(lesson.id);
      const isUnlocked = Progress.isLessonUnlocked(lesson.id, lessons);
      const center = nodeCoordsOrFallback(nodeCenters, idx);

      // Card positioning logic
      const popoverWidth = 250;
      const popoverHeight = 160;

      let leftPos = center.cx - (popoverWidth / 2);
      let topPos = center.cy - popoverHeight - 20; // Default: above node
      let isBelow = false;

      if (topPos < 10) {
        topPos = center.cy + 84; // Position below node and its label if near top
        isBelow = true;
      }

      popoverContainer.innerHTML = `
        <div class="node-popover ${isBelow ? 'pos-below' : ''}" 
             style="left: ${Math.max(10, leftPos)}px; top: ${topPos}px; width: ${popoverWidth}px;">
          <div class="popover-head">
            <h2>${lesson.title}</h2>
            <button id="btn-popover-close" class="icon-btn" aria-label="Close">${Icons.close(16)}</button>
          </div>
          <p>${isCompleted ? 'Completed. ' : ''}${lesson.quiz.length} questions, +50 XP</p>
          ${isUnlocked ? `
            <button id="pop-btn-play" class="btn btn-main">Play</button>
          ` : `
            <p class="status-locked">Locked. Complete the previous level first.</p>
          `}
        </div>
      `;

      // Event Handlers inside Popover
      popoverContainer.querySelector('#btn-popover-close').addEventListener('click', (e) => {
        e.stopPropagation();
        closePopover();
      });

      if (isUnlocked) {
        popoverContainer.querySelector('#pop-btn-play').addEventListener('click', (e) => {
          e.stopPropagation();
          SFX.playClick();
          router.navigate('quiz', { lesson });
        });
      }

      // Smooth scroll viewport to bring node into center
      scrollToNode(idx);
    };

    const scrollToNode = (nodeIdx) => {
      const center = nodeCoordsOrFallback(nodeCenters, nodeIdx);
      const viewport = container.querySelector('#map-viewport');
      if (viewport) {
        viewport.scrollTo({
          left: Math.max(0, center.cx - (viewport.clientWidth / 2)),
          behavior: 'smooth'
        });
      }
    };

    // Node Click Handlers
    container.querySelectorAll('.map-node').forEach((node) => {
      const handler = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const lessonId = node.getAttribute('data-lesson-id');
        const idx = parseInt(node.getAttribute('data-node-idx'), 10);
        const lesson = lessons.find(l => l.id === lessonId);
        if (!lesson) return;

        SFX.playClick();
        openPopoverForLesson(lesson, idx);
      };

      node.addEventListener('click', handler);
      node.addEventListener('contextmenu', handler);
    });

    // Close popover when clicking anywhere else on stage
    container.querySelector('#map-viewport').addEventListener('click', (e) => {
      if (!e.target.closest('.map-node') && !e.target.closest('.node-popover')) {
        closePopover();
      }
    });

    // Auto-open popover on current active level node when map loads
    const activeIndex = lessons.findIndex(l => !profile.completed_lessons.includes(l.id) && Progress.isLessonUnlocked(l.id, lessons));
    const targetIdx = activeIndex >= 0 ? activeIndex : 0;

    setTimeout(() => {
      openPopoverForLesson(lessons[targetIdx], targetIdx);
    }, 200);
  }
};

function nodeCoordsOrFallback(centers, idx) {
  if (centers[idx]) return centers[idx];
  const last = centers[centers.length - 1];
  return { cx: last.cx + (idx - centers.length + 1) * 200, cy: (idx % 2 === 0 ? 150 : 230) };
}
