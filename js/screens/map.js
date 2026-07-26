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
      <div class="screen-wrapper">
        
        <!-- Game Section Header Bar -->
        <div style="background-color: var(--win-grey); border-bottom: 2px solid var(--win-shadow-dark); padding: 8px 16px; display: flex; justify-content: space-between; align-items: center; z-index: 10;">
          <div style="font-family: var(--font-win-sans); font-weight: bold; font-size: 13px; color: var(--win-navy); display: inline-flex; align-items: center; gap: 6px;">
            ${Icons.game(14, 'var(--win-navy)')} WORLD MAP - SECTION 1: FOUNDATION (TAP LEVEL TO PLAY ➔)
          </div>
          <button id="btn-home" class="win-btn" style="padding: 4px 10px; font-size: 11px;">
            Home
          </button>
        </div>

        <!-- Horizontal Overworld Map Canvas -->
        <div class="map-viewport-horizontal" id="map-viewport">
          <div class="map-horizontal-stage" id="map-stage" style="width: ${stageWidth}px; height: 380px; position: relative;">
            
            <!-- Dynamic SVG Path Connecting Line -->
            <svg class="map-svg-horizontal" style="width: ${stageWidth}px; height: 380px; position: absolute; top:0; left:0;" viewBox="0 0 ${stageWidth} 380">
              <!-- Dark Path Drop Shadow -->
              <path d="${pathD}" stroke="rgba(0, 0, 0, 0.4)" stroke-width="12" stroke-linecap="round" fill="none"/>
              <!-- Yellow Dashed Smooth Path -->
              <path d="${pathD}" stroke="#ffff00" stroke-width="6" stroke-dasharray="12,8" stroke-linecap="round" fill="none"/>
            </svg>

            <!-- Map Nodes -->
            ${lessons.map((lesson, idx) => {
              const isCompleted = profile.completed_lessons.includes(lesson.id);
              const isUnlocked = Progress.isLessonUnlocked(lesson.id, lessons);
              const isActive = isUnlocked && !isCompleted;
              const center = nodeCenters[idx];

              let nodeClass = 'locked';
              let icon = '🔒';
              if (isCompleted) {
                nodeClass = 'completed';
                icon = Icons.check(18, 'var(--win-black)');
              } else if (isActive) {
                nodeClass = 'active';
                icon = Icons.star(18, '#ffffff');
              }

              return `
                <div class="map-node-absolute ${nodeClass}" data-lesson-id="${lesson.id}" data-node-idx="${idx}"
                     style="left: ${center.cx - 32}px; top: ${center.cy - 32}px;">
                  ${icon}
                  ${isActive ? `
                    <!-- Standard User Avatar -->
                    <div style="position:absolute; top:-38px; left:50%; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; pointer-events:none;">
                      <div>${Icons.user(20, '#ffff00')}</div>
                      <div style="font-weight:bold; font-size:9px; color:yellow; background:black; padding:1px 5px; border:1px solid white; border-radius:3px;">YOU</div>
                    </div>
                  ` : ''}
                  <div class="node-label">0${idx + 1}. ${lesson.title}</div>
                </div>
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
        topPos = center.cy + 45; // Position below node if near top
        isBelow = true;
      }

      popoverContainer.innerHTML = `
        <div class="node-popover-card ${isBelow ? 'pos-below' : ''}" 
             style="left: ${Math.max(10, leftPos)}px; top: ${topPos}px; width: ${popoverWidth}px;">
          
          <div class="win-titlebar">
            <span>LEVEL 0${idx + 1}: ${lesson.title.toUpperCase()}</span>
            <button id="btn-popover-close" class="win-title-btn">X</button>
          </div>

          <div class="popover-body">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size: 11px; font-weight: bold; font-family: var(--font-win-mono); color: ${isCompleted ? 'var(--win-green)' : (isUnlocked ? 'var(--win-navy)' : 'var(--win-red)')};">
                ${isCompleted ? '✓ LESSON COMPLETED' : (isUnlocked ? '★ READY TO PLAY' : '🔒 LOCKED STAGE')}
              </span>
              <span style="font-size: 11px; font-weight: bold; color: var(--win-gold); background: #000; padding: 2px 6px; border-radius: 3px;">
                +50 XP
              </span>
            </div>

            <div style="font-size: 12px; color: #333; line-height: 1.4;">
              Questions: <strong>${lesson.quiz.length}</strong>
            </div>
          </div>

          <div class="popover-actions">
            ${isUnlocked ? `
              <button id="pop-btn-play" class="win-btn win-btn-navy" style="font-size: 13px; padding: 8px; width: 100%;">
                ▶ PLAY LEVEL NOW
              </button>
            ` : `
              <div style="font-size: 11px; color: var(--win-red); font-weight: bold; width: 100%; text-align: center;">
                🔒 Complete previous level to unlock!
              </div>
            `}
          </div>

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
    container.querySelectorAll('.map-node-absolute').forEach((node) => {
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
      if (!e.target.closest('.map-node-absolute') && !e.target.closest('.node-popover-card')) {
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
