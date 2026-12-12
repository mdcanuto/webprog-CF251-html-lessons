(function () {
  if (typeof Vue === "undefined") {
    return;
  }

  // =========================================================
  // Vue.js Component 1: Picture Gallery (v-for) + Lightbox
  // Based on W3Schools Vue v-for image gallery pattern
  // =========================================================
  const galleryMount = document.getElementById("travel-gallery-app");
  if (galleryMount) {
    const galleryApp = Vue.createApp({});

    galleryApp.component("travel-gallery", {
      data() {
        return {
          activeIndex: null,
          travelPhotos: [
            {
              name: "Katara Towers at Night",
              subtitle: "Marina Reflections",
              url: "images/travel-01.svg",
              width: 480,
              height: 640,
              alt: "Katara Towers illuminated at night reflecting over the marina",
              objectPosition: "center 62%"
            },
            {
              name: "Place Vendôme Canal",
              subtitle: "Golden Hour Promenade",
              url: "images/travel-02.svg",
              width: 480,
              height: 640,
              alt: "Classical waterfront promenade and blue canal under clear skies",
              objectPosition: "center 65%"
            },
            {
              name: "City Skyline at Dusk",
              subtitle: "Twilight Bay View",
              url: "images/travel-03.svg",
              width: 720,
              height: 540,
              alt: "Glowing city skyline reflected across calm twilight waters",
              objectPosition: "center center"
            },
            {
              name: "Little Great Wall Trail",
              subtitle: "Misty Hills",
              url: "images/travel-11.svg",
              width: 487,
              height: 367,
              alt: "Fog drifting softly over rolling green highland hills and wooden fences",
              objectPosition: "center center"
            }
          ]
        };
      },
      computed: {
        activePhoto() {
          if (this.activeIndex === null) {
            return null;
          }
          return this.travelPhotos[this.activeIndex];
        }
      },
      methods: {
        openLightbox(index) {
          this.activeIndex = (index + this.travelPhotos.length) % this.travelPhotos.length;
          document.body.style.overflow = "hidden";
        },
        closeLightbox() {
          this.activeIndex = null;
          document.body.style.overflow = "";
        },
        prevPhoto() {
          if (this.activeIndex !== null) {
            this.openLightbox(this.activeIndex - 1);
          }
        },
        nextPhoto() {
          if (this.activeIndex !== null) {
            this.openLightbox(this.activeIndex + 1);
          }
        },
        handleKeydown(event) {
          if (this.activeIndex === null) {
            return;
          }
          if (event.key === "Escape") {
            this.closeLightbox();
          } else if (event.key === "ArrowLeft") {
            this.prevPhoto();
          } else if (event.key === "ArrowRight") {
            this.nextPhoto();
          }
        }
      },
      mounted() {
        window.addEventListener("keydown", this.handleKeydown);
      },
      beforeUnmount() {
        window.removeEventListener("keydown", this.handleKeydown);
      },
      template: `
        <div>
          <div class="travel-gallery">
            <figure
              v-for="(photo, index) in travelPhotos"
              :key="photo.name"
              class="travel-item"
            >
              <div class="travel-img-wrap">
                <button
                  type="button"
                  class="travel-img-trigger"
                  :aria-label="'View ' + photo.name + ' full size'"
                  @click="openLightbox(index)"
                >
                  <img
                    :src="photo.url"
                    :width="photo.width"
                    :height="photo.height"
                    :alt="photo.alt"
                    :style="{ objectPosition: photo.objectPosition }"
                    loading="lazy"
                  >
                </button>
              </div>
              <figcaption class="travel-caption">
                <span class="caption-title">{{ photo.name }}</span>
                <span class="caption-sub">{{ photo.subtitle }}</span>
              </figcaption>
            </figure>
          </div>

          <div
            v-if="activePhoto"
            class="lightbox open"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            @click.self="closeLightbox"
          >
            <button
              type="button"
              class="lightbox-close"
              aria-label="Close photo viewer"
              @click="closeLightbox"
            >✕</button>
            <button
              type="button"
              class="lightbox-nav lightbox-prev"
              aria-label="Previous photo"
              @click="prevPhoto"
            >‹</button>
            <div class="lightbox-stage">
              <img :src="activePhoto.url" :alt="activePhoto.alt" class="lightbox-img">
              <div class="lightbox-meta">
                <span class="lightbox-caption">{{ activePhoto.name }} — {{ activePhoto.subtitle }}</span>
                <span class="lightbox-counter">{{ activeIndex + 1 }} / {{ travelPhotos.length }}</span>
              </div>
            </div>
            <button
              type="button"
              class="lightbox-nav lightbox-next"
              aria-label="Next photo"
              @click="nextPhoto"
            >›</button>
          </div>
        </div>
      `
    });

    galleryMount.innerHTML = "<travel-gallery></travel-gallery>";
    galleryApp.mount("#travel-gallery-app");
  }

  // =========================================================
  // Vue.js Component 2: Guestbook / Comments & Survey Form
  // Based on W3Schools Vue forms & shopping list pattern
  // =========================================================
  const guestbookMount = document.getElementById("guestbook-app");
  if (guestbookMount) {
    const STORAGE_KEY = "mmc_personal_site_guestbook_v1";
    const defaultEntries = [
      {
        id: 1,
        name: "Marcuz Mari",
        favoriteSection: "Vinyl Music Player",
        rating: 5,
        message: "Welcome to my guestbook! Feel free to leave a comment, tell me your favorite song on the vinyl player, or rate the site.",
        recommend: true,
        timestamp: "Host Note"
      }
    ];

    function loadSavedEntries() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) {
          return defaultEntries.slice();
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultEntries.slice();
      } catch (e) {
        return defaultEntries.slice();
      }
    }

    const guestbookApp = Vue.createApp({});

    guestbookApp.component("guestbook-survey", {
      data() {
        return {
          visitorName: "",
          favoriteSection: "Memories from Travels",
          visitorRating: 5,
          visitorMessage: "",
          recommendSite: true,
          statusNotice: "",
          entries: loadSavedEntries()
        };
      },
      computed: {
        averageRating() {
          if (this.entries.length === 0) {
            return "0.0";
          }
          const sum = this.entries.reduce(function (total, item) {
            return total + Number(item.rating || 5);
          }, 0);
          return (sum / this.entries.length).toFixed(1);
        },
        recommendedCount() {
          return this.entries.filter(function (item) {
            return item.recommend;
          }).length;
        }
      },
      methods: {
        saveEntries() {
          try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.entries));
          } catch (e) {
            // Ignore storage quota / private mode restrictions
          }
        },
        addEntry() {
          const trimmedName = this.visitorName.trim();
          const trimmedMsg = this.visitorMessage.trim();
          if (!trimmedName || !trimmedMsg) {
            this.statusNotice = "Please fill in both your name and a short comment.";
            return;
          }

          const now = new Date();
          const dateLabel = now.toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric"
          });

          const newEntry = {
            id: Date.now(),
            name: trimmedName,
            favoriteSection: this.favoriteSection,
            rating: Number(this.visitorRating),
            message: trimmedMsg,
            recommend: Boolean(this.recommendSite),
            timestamp: dateLabel
          };

          this.entries.unshift(newEntry);
          this.saveEntries();

          this.visitorName = "";
          this.favoriteSection = "Memories from Travels";
          this.visitorRating = 5;
          this.visitorMessage = "";
          this.recommendSite = true;
          this.statusNotice = "Thank you for signing the guestbook!";
        },
        toggleRecommend(entry) {
          entry.recommend = !entry.recommend;
          this.saveEntries();
        },
        removeEntry(id) {
          this.entries = this.entries.filter(function (item) {
            return item.id !== id;
          });
          this.saveEntries();
        },
        formatStars(rating) {
          const count = Math.max(1, Math.min(5, Number(rating) || 5));
          return "★".repeat(count) + "☆".repeat(5 - count);
        }
      },
      template: `
        <div class="guestbook-layout">
          <form class="guestbook-form" v-on:submit.prevent="addEntry">
            <div class="form-row-two">
              <div class="form-field">
                <label for="gb-name">Your Name</label>
                <input
                  id="gb-name"
                  type="text"
                  required
                  maxlength="60"
                  placeholder="Enter your name or nickname"
                  v-model="visitorName"
                >
              </div>

              <div class="form-field">
                <label for="gb-section">Favorite Part of the Site</label>
                <select id="gb-section" v-model="favoriteSection">
                  <option value="Memories from Travels">Memories from Travels</option>
                  <option value="Vinyl Music Player">Vinyl Music Player</option>
                  <option value="About Me">About Me</option>
                  <option value="Overall Design &amp; Vibe">Overall Design &amp; Vibe</option>
                </select>
              </div>
            </div>

            <div class="form-row-two">
              <div class="form-field">
                <label for="gb-rating">Site Rating (1–5 Stars)</label>
                <select id="gb-rating" v-model.number="visitorRating">
                  <option :value="5">5 ★ — Loved it!</option>
                  <option :value="4">4 ★ — Great</option>
                  <option :value="3">3 ★ — Good</option>
                  <option :value="2">2 ★ — Needs polish</option>
                  <option :value="1">1 ★ — Not my vibe</option>
                </select>
              </div>

              <div class="form-field form-checkbox-wrap">
                <label class="checkbox-label" for="gb-recommend">
                  <input id="gb-recommend" type="checkbox" v-model="recommendSite">
                  <span>I would recommend this personal website</span>
                </label>
              </div>
            </div>

            <div class="form-field">
              <label for="gb-message">Comment / Guestbook Message</label>
              <textarea
                id="gb-message"
                rows="3"
                required
                maxlength="320"
                placeholder="Write a note, song recommendation, or feedback..."
                v-model="visitorMessage"
              ></textarea>
            </div>

            <div class="form-submit-row">
              <button type="submit" class="cta-btn cta-primary form-submit-btn">Post to Guestbook</button>
              <span v-if="statusNotice" class="form-status-msg">{{ statusNotice }}</span>
            </div>
          </form>

          <div class="guestbook-feed">
            <div class="guestbook-stats">
              <div class="stat-pill">
                <span class="stat-label">Entries</span>
                <strong class="stat-value">{{ entries.length }}</strong>
              </div>
              <div class="stat-pill">
                <span class="stat-label">Avg Rating</span>
                <strong class="stat-value">{{ averageRating }} ★</strong>
              </div>
              <div class="stat-pill">
                <span class="stat-label">Recommended</span>
                <strong class="stat-value">{{ recommendedCount }}</strong>
              </div>
            </div>

            <ul class="guestbook-list">
              <li
                v-for="entry in entries"
                :key="entry.id"
                class="guestbook-entry"
                :class="{ 'entry-recommended': entry.recommend }"
              >
                <div class="entry-top">
                  <div class="entry-author-group">
                    <strong class="entry-author">{{ entry.name }}</strong>
                    <span class="entry-tag">{{ entry.favoriteSection }}</span>
                  </div>
                  <span class="entry-stars" :aria-label="entry.rating + ' out of 5 stars'">{{ formatStars(entry.rating) }}</span>
                </div>

                <p class="entry-message">{{ entry.message }}</p>

                <div class="entry-footer">
                  <span class="entry-date">{{ entry.timestamp }}</span>
                  <div class="entry-actions">
                    <button
                      type="button"
                      class="entry-action-btn"
                      @click="toggleRecommend(entry)"
                    >{{ entry.recommend ? "★ Recommended" : "☆ Recommend" }}</button>
                    <button
                      v-if="entry.id !== 1"
                      type="button"
                      class="entry-action-btn entry-delete-btn"
                      @click="removeEntry(entry.id)"
                    >Remove</button>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      `
    });

    guestbookMount.innerHTML = "<guestbook-survey></guestbook-survey>";
    guestbookApp.mount("#guestbook-app");
  }
})();
