/* ==========================================================================
   Learning Language - Dynamic & Lazy Course Data Loader
   Supports multi-language loading on demand (English, Korean, etc.)
   ========================================================================== */

export const DataLoader = {
  coursesManifestCache: null,
  courseDataCache: {},

  async getCoursesManifest() {
    if (this.coursesManifestCache) return this.coursesManifestCache;
    try {
      const res = await fetch('./data/courses.json');
      const data = await res.json();
      this.coursesManifestCache = data;
      return data;
    } catch (err) {
      console.error('Failed to load courses manifest:', err);
      throw err;
    }
  },

  async loadCourseData(courseId = 'english') {
    if (this.courseDataCache[courseId]) {
      return this.courseDataCache[courseId];
    }

    try {
      const manifest = await this.getCoursesManifest();
      const courseInfo = manifest.find(c => c.id === courseId) || manifest[0];

      // Fetch per-course manifest.json containing unit file references
      const courseManifestRes = await fetch(`./data/${courseId}/manifest.json`);
      const courseManifest = await courseManifestRes.json();

      // Fetch unit JSON files (unit_01_pemula.json, unit_02_menengah.json, etc.)
      const unitPromises = courseManifest.units.map(u =>
        fetch(`./data/${courseId}/${u.file}`).then(r => r.json())
      );

      const loadedUnits = await Promise.all(unitPromises);

      const sections = [];
      const lessons = [];

      loadedUnits.forEach(unit => {
        const lessonIds = unit.lessons.map(l => l.id);
        sections.push({
          id: unit.id,
          title: unit.title,
          level: unit.level,
          description: unit.description,
          difficulty: unit.difficulty,
          lessons: lessonIds
        });
        lessons.push(...unit.lessons);
      });

      const result = {
        courseInfo,
        sections,
        lessons,
        units: loadedUnits
      };

      this.courseDataCache[courseId] = result;
      return result;
    } catch (err) {
      console.error(`Failed to load data for course '${courseId}':`, err);
      throw err;
    }
  }
};
