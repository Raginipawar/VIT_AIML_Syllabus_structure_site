/* ==========================================================================
   script.js
   All interactivity for the single-page VIT site, written with jQuery only
   (Bootstrap's bundled JS is used strictly for its components: Offcanvas
   menu and the Accordion in "Study at VIT" — no other JS framework/library
   is used anywhere in this project).
   ========================================================================== */

$(function () {

  /* ======================================================================
     1. SECTION NAVIGATION (single-page section switching)
     --------------------------------------------------------------------
     Routed entirely through the URL hash (#page or #academics/y/t/d/b/g)
     so the browser's native Back/Forward buttons work: every click here
     just changes location.hash, and a single "hashchange" handler is what
     actually swaps the visible page / drill-down level. That handler is
     also what runs on page load, so a reload or a shared link lands on
     the right screen too.
     ====================================================================== */
  var VALID_PAGES = ["home", "academics", "studyatvit", "about", "aimldept"];

  function showPage(target) {
    $(".vit-page").addClass("d-none");
    $("#" + target).removeClass("d-none").addClass("vit-fade-in");

    // Highlight active link in the offcanvas menu
    $(".vit-menu-nav .nav-link").removeClass("active");
    $('.vit-menu-nav .nav-link[data-nav-target="' + target + '"]').addClass("active");

    // Close the offcanvas menu if it is open
    var offcanvasEl = document.getElementById("vitMenu");
    var offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasEl);
    if (offcanvasInstance) offcanvasInstance.hide();

    // Jump to top instantly (not animated) — the content underneath has
    // already been swapped to the new page, so animating the scroll
    // position here would visibly scroll through the NEW page's content
    // from wherever the old page's scroll position happened to be, which
    // reads as a random jump rather than a transition. The .vit-fade-in
    // class above is what actually provides the smooth transition.
    window.scrollTo(0, 0);
  }

  // Rebuilds academicsState from the hash segments after "academics"
  // (year, track, div, batch, group), validating each against real data
  // so a hand-edited/garbage hash just falls back to whatever's valid.
  function parseAcademicsHash(parts) {
    var state = { year: null, track: null, div: null, batch: null, group: null };
    if (parts[0] && YEARS.indexOf(parts[0]) !== -1) {
      state.year = parts[0];
      var trackMatch = parts[1] && TRACKS.some(function (t) { return t.code === parts[1]; });
      if (trackMatch) {
        state.track = parts[1];
        if (parts[2] && DIVISIONS.indexOf(parts[2]) !== -1) {
          state.div = parts[2];
          var batches = ACADEMICS[state.year][state.track][state.div].batches;
          var batchObj = parts[3] && batches.find(function (b) { return b.id === parts[3]; });
          if (batchObj) {
            state.batch = batchObj.id;
            var groupObj = parts[4] && batchObj.groups.find(function (g) { return g.id === parts[4]; });
            if (groupObj) state.group = groupObj.id;
          }
        }
      }
    }
    return state;
  }

  // Builds a "#academics/y/t/d/b/g" hash from a (partial) state object,
  // stopping at the first missing piece.
  function academicsHash(state) {
    var segs = ["academics"];
    if (!state.year) return segs.join("/");
    segs.push(state.year);
    if (!state.track) return segs.join("/");
    segs.push(state.track);
    if (!state.div) return segs.join("/");
    segs.push(state.div);
    if (!state.batch) return segs.join("/");
    segs.push(state.batch);
    if (state.group) segs.push(state.group);
    return segs.join("/");
  }

  function handleHashChange() {
    var parts = location.hash.replace(/^#/, "").split("/").filter(Boolean);
    var page = parts[0] && VALID_PAGES.indexOf(parts[0]) !== -1 ? parts[0] : "home";

    if (page === "academics") {
      academicsState = parseAcademicsHash(parts.slice(1));
      renderAcademics();
    }

    showPage(page);
  }

  // Sets the hash (triggering handleHashChange via "hashchange"). If the
  // target hash is already current, hashchange won't fire on its own, so
  // re-run the handler manually (e.g. re-clicking "Academics" while deep
  // in the drill-down still needs to reset it — that case sets a
  // *different* hash so it's fine; this guards the identical-hash case).
  function goTo(hash) {
    if (location.hash === "#" + hash) handleHashChange();
    else location.hash = hash;
  }

  // Any element with data-nav-target (navbar logo, offcanvas links, hero
  // buttons, home tiles, footer links) triggers section navigation.
  $(document).on("click", "[data-nav-target]", function (e) {
    e.preventDefault();
    goTo($(this).data("nav-target"));
  });

  $(window).on("hashchange", handleHashChange);

  /* ======================================================================
     2. HOME SECTION — stats strip, quick tiles, accreditation strip
     ====================================================================== */
  function renderHome() {
    // Stats strip
    var $stats = $("#statsStrip").empty();
    ABOUT_DATA.stats.forEach(function (s) {
      $stats.append(
        '<div class="col-6 col-md-2 vit-stat-item">' +
          '<div class="vit-stat-value">' + s.value + "</div>" +
          '<div class="vit-stat-label">' + s.label + "</div>" +
        "</div>"
      );
    });

    // Quick nav tiles — photo card + overlaid label, same photos used on
    // each section's own page-header. AIML Department has no photo yet,
    // so it gets an icon tile in the same style instead.
    var tiles = [
      { img: "assets/academics-bg.webp", title: "Academics", target: "academics" },
      { img: "assets/study-bg.webp", title: "Study at VIT", target: "studyatvit" },
      { img: "assets/aimldept-tile.jpg", title: "AIML R&D", target: "aimldept" },
      { img: "assets/about-bg.webp", title: "About VIT", target: "about" }
    ];
    var $tiles = $("#homeTiles").empty();
    tiles.forEach(function (t) {
      var photoHtml = t.img
        ? '<div class="vit-tile-photo" style="background-image:url(\'' + t.img + '\')">'
        : '<div class="vit-tile-photo vit-tile-photo-icon"><i class="bi ' + t.icon + '"></i>';
      $tiles.append(
        '<div class="col-sm-6 col-lg-3">' +
          '<div class="vit-tile" data-nav-target="' + t.target + '">' +
            photoHtml +
              '<span class="vit-tile-label">' + t.title + '</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    });

    // Accreditation strip
    var $accred = $("#accredStrip").empty();
    ABOUT_DATA.accreditations.forEach(function (a) {
      $accred.append(
        '<div class="col-auto"><span class="vit-accred-chip"><i class="bi bi-patch-check-fill"></i>' + a + "</span></div>"
      );
    });
  }

  /* ======================================================================
     3. ABOUT SECTION
     ====================================================================== */
  function renderAbout() {
    $("#aboutHistory").text(ABOUT_DATA.history);
    $("#instVision").text(ABOUT_DATA.instituteVision);
    $("#deptVision").text(ABOUT_DATA.deptVision);

    var $im = $("#instMission").empty();
    ABOUT_DATA.instituteMission.forEach(function (m) { $im.append("<li>" + m + "</li>"); });

    var $dm = $("#deptMission").empty();
    ABOUT_DATA.deptMission.forEach(function (m) { $dm.append("<li>" + m + "</li>"); });

    var $peo = $("#peoTableBody").empty();
    ABOUT_DATA.peos.forEach(function (p) {
      $peo.append(
        "<tr><td><strong>" + p.code + "</strong></td><td>" + p.focus + "</td><td>" + p.text + "</td></tr>"
      );
    });

    var $po = $("#poList").empty();
    ABOUT_DATA.pos.forEach(function (p) { $po.append("<li>" + p + "</li>"); });

    var $pso = $("#psoList").empty();
    ABOUT_DATA.psos.forEach(function (p) { $pso.append("<li>" + p + "</li>"); });

    var $al = $("#aboutAccredList").empty();
    ABOUT_DATA.accreditations.forEach(function (a) {
      $al.append("<li><i class='bi bi-check-circle-fill'></i>" + a + "</li>");
    });
  }

  /* ======================================================================
     4. STUDY AT VIT SECTION
     ====================================================================== */
  function renderStudy() {
    $("#studyProgTitle").text(STUDY_DATA.programme + ", A.Y. " + STUDY_DATA.academicYear);
    $("#studyNepNote").text(STUDY_DATA.nepNote);

    var $acc = $("#studyAccordion").empty();
    STUDY_DATA.modules.forEach(function (m, idx) {
      var headId = "heading" + idx;
      var collId = "collapse" + idx;
      var subjectsHtml = "<ul>";
      m.subjects.forEach(function (s) { subjectsHtml += "<li>" + s + "</li>"; });
      subjectsHtml += "</ul>";

      $acc.append(
        '<div class="accordion-item">' +
          '<h2 class="accordion-header" id="' + headId + '">' +
            '<button class="accordion-button ' + (idx === 0 ? "" : "collapsed") + '" type="button" ' +
              'data-bs-toggle="collapse" data-bs-target="#' + collId + '" ' +
              'aria-expanded="' + (idx === 0 ? "true" : "false") + '" aria-controls="' + collId + '">' +
              m.year + ": " + m.moduleLabel +
              '<span class="vit-module-badge">' + m.credits + " Credits</span>" +
            "</button>" +
          "</h2>" +
          '<div id="' + collId + '" class="accordion-collapse collapse ' + (idx === 0 ? "show" : "") + '" ' +
            'aria-labelledby="' + headId + '" data-bs-parent="#studyAccordion">' +
            '<div class="accordion-body">' + subjectsHtml + "</div>" +
          "</div>" +
        "</div>"
      );
    });
  }

  /* ======================================================================
     5. AIML DEPARTMENT SECTION — faculty grid
     ====================================================================== */
  function renderFaculty() {
    var $grid = $("#facultyGrid").empty();
    FACULTY_DATA.forEach(function (f) {
      var avatarHtml;
      if (f.photo) {
        avatarHtml = '<img class="vit-faculty-photo" src="' + f.photo + '" alt="' + f.name + '">';
      } else {
        var initials = f.name.replace(/^(Dr\.|Mrs\.|Mr\.|Ms\.)\s*/i, "")
          .split(" ").filter(Boolean).map(function (n) { return n[0]; }).slice(0, 2).join("");
        avatarHtml = '<div class="vit-faculty-avatar">' + initials + '</div>';
      }
      $grid.append(
        '<div class="col-sm-6 col-lg-3">' +
          '<div class="vit-faculty-card">' +
            avatarHtml +
            '<h6>' + f.name + '</h6>' +
            '<p class="vit-faculty-dept">Computer Science and Engineering (Artificial Intelligence &amp; Machine Learning)</p>' +
            '<small>' + f.designation + '</small>' +
          '</div>' +
        '</div>'
      );
    });
  }

  function renderStudentResearch() {
    $("#studentResearchIntro").text(STUDENT_RESEARCH_DATA.intro);
    var $cats = $("#studentResearchCategories").empty();
    STUDENT_RESEARCH_DATA.categories.forEach(function (c) {
      $cats.append(
        '<div class="col-auto"><span class="vit-accred-chip"><i class="bi bi-mortarboard-fill"></i>' + c + "</span></div>"
      );
    });
  }

  function renderResearch() {
    var $cats = $("#researchCategories").empty();
    RESEARCH_CATEGORIES.forEach(function (c) {
      $cats.append(
        '<div class="col-auto"><span class="vit-accred-chip"><i class="bi bi-patch-check-fill"></i>' + c + "</span></div>"
      );
    });
  }

  /* ======================================================================
     6. ACADEMICS DRILL-DOWN
        Year -> Track (EDI/CP/DT) -> Division -> Batch -> Group -> Members
     ====================================================================== */
  var academicsState = { year: null, track: null, div: null, batch: null, group: null };

  function renderBreadcrumb() {
    var $bc = $("#academicsBreadcrumb").empty();
    var crumbs = [{ label: "Academics", level: "root" }];

    if (academicsState.year) crumbs.push({ label: YEAR_LABELS[academicsState.year], level: "year" });
    if (academicsState.track) {
      var trackLabel = TRACKS.find(function (t) { return t.code === academicsState.track; }).label;
      crumbs.push({ label: trackLabel, level: "track" });
    }
    if (academicsState.div) crumbs.push({ label: "Division " + academicsState.div, level: "div" });
    if (academicsState.batch) crumbs.push({ label: "Batch " + academicsState.batch.replace("b", ""), level: "batch" });
    if (academicsState.group) crumbs.push({ label: "Group " + academicsState.group.replace("g", ""), level: "group" });

    crumbs.forEach(function (c, idx) {
      var isLast = idx === crumbs.length - 1;
      if (isLast) {
        $bc.append('<li class="breadcrumb-item active" aria-current="page">' + c.label + "</li>");
      } else {
        $bc.append('<li class="breadcrumb-item"><a data-crumb-level="' + c.level + '">' + c.label + "</a></li>");
      }
    });
  }

  // Breadcrumb click -> jump the hash back to that level
  $(document).on("click", "[data-crumb-level]", function () {
    var level = $(this).data("crumb-level");
    var s = academicsState;
    if (level === "root") goTo("academics");
    else if (level === "year") goTo(academicsHash({ year: s.year }));
    else if (level === "track") goTo(academicsHash({ year: s.year, track: s.track }));
    else if (level === "div") goTo(academicsHash({ year: s.year, track: s.track, div: s.div }));
    else if (level === "batch") goTo(academicsHash({ year: s.year, track: s.track, div: s.div, batch: s.batch }));
  });

  function backButtonHtml() {
    return '<button type="button" class="vit-back-btn" id="academicsBackBtn"><i class="bi bi-arrow-left me-1"></i>Back</button>';
  }
  $(document).on("click", "#academicsBackBtn", function () {
    var s = academicsState;
    if (s.group) goTo(academicsHash({ year: s.year, track: s.track, div: s.div, batch: s.batch }));
    else if (s.batch) goTo(academicsHash({ year: s.year, track: s.track, div: s.div }));
    else if (s.div) goTo(academicsHash({ year: s.year, track: s.track }));
    else if (s.track) goTo(academicsHash({ year: s.year }));
    else if (s.year) goTo("academics");
    else goTo("home");
  });

  function renderAcademics() {
    renderBreadcrumb();
    var $c = $("#academicsContent").empty().removeClass("vit-fade-in")[0].offsetHeight; // reflow for animation restart
    var $content = $("#academicsContent").addClass("vit-fade-in");

    // ---------- LEVEL 1: choose Year ----------
    if (!academicsState.year) {
      var html = backButtonHtml() +
        '<h5 class="vit-grid-heading">Select Academic Year</h5><div class="row g-4 g-lg-5">';
      YEARS.forEach(function (y) {
        html +=
          '<div class="col-6 col-md-3">' +
            '<div class="vit-drill-card" data-select-year="' + y + '">' +
              '<div class="vit-drill-icon">' + y + "</div>" +
              "<h6>" + YEAR_LABELS[y] + "</h6>" +
              "<small>EDI &middot; CP &middot; DT</small>" +
            "</div>" +
          "</div>";
      });
      html += "</div>";
      $content.html(html);
      return;
    }

    // ---------- LEVEL 2: choose Track (EDI / CP / DT) ----------
    if (!academicsState.track) {
      var html2 = backButtonHtml() +
        '<h5 class="vit-grid-heading">' + YEAR_LABELS[academicsState.year] + ": Select Track</h5>" +
        '<div class="row g-4 g-lg-5">';
      TRACKS.forEach(function (t) {
        html2 +=
          '<div class="col-md-4">' +
            '<div class="vit-drill-card vit-track-card" data-select-track="' + t.code + '">' +
              '<div class="vit-drill-icon">' + t.code + "</div>" +
              "<h6>" + t.label + "</h6>" +
              "<small>" + DIVISIONS.length + " Division" + (DIVISIONS.length === 1 ? "" : "s") +
                " &middot; " + DIVISIONS.join(", ") + "</small>" +
            "</div>" +
          "</div>";
      });
      html2 += "</div>";
      $content.html(html2);
      return;
    }

    // ---------- LEVEL 3: choose Division ----------
    if (!academicsState.div) {
      var trackLabel3 = TRACKS.find(function (t) { return t.code === academicsState.track; }).label;
      var html3 = backButtonHtml();

      // DT track gets a small scrolling ticker of real IEEE/Springer
      // conference & call-for-papers links, per request.
      if (academicsState.track === "DT") {
        var tickerItems = DT_CONFERENCES.map(function (c) {
          return '<a class="vit-conf-item" href="' + c.url + '" target="_blank" rel="noopener">' +
            '<span class="vit-conf-org">' + c.org + '</span>' +
            '<span class="vit-conf-name">' + c.name + '</span>' +
            '<span class="vit-conf-when"><i class="bi bi-calendar-event me-1"></i>' + c.when + '</span>' +
            '<i class="bi bi-box-arrow-up-right vit-conf-link-icon"></i>' +
          '</a>';
        }).join("");
        html3 +=
          '<div class="vit-conf-ticker-wrap mb-4">' +
            '<div class="vit-conf-ticker-label"><i class="bi bi-mortarboard me-1"></i>Latest IEEE / Springer Conferences &amp; CFPs</div>' +
            '<div class="vit-conf-ticker">' +
              '<div class="vit-conf-track">' + tickerItems + tickerItems + '</div>' +
            '</div>' +
          '</div>';
      }

      html3 +=
        '<h5 class="vit-grid-heading">' + YEAR_LABELS[academicsState.year] + ": " + trackLabel3 + ": Select Division</h5>" +
        '<div class="row g-3 g-lg-4">';
      DIVISIONS.forEach(function (d) {
        html3 +=
          '<div class="col-4 col-md-2">' +
            '<button type="button" class="vit-div-btn" data-select-div="' + d + '">Div ' + d +
              "<small>3 Batches</small>" +
            "</button>" +
          "</div>";
      });
      html3 += "</div>";
      $content.html(html3);
      return;
    }

    // ---------- LEVEL 4: choose Batch ----------
    if (!academicsState.batch) {
      var divData = ACADEMICS[academicsState.year][academicsState.track][academicsState.div];
      var html4 = backButtonHtml() +
        '<h5 class="vit-grid-heading">Division ' + academicsState.div + ": Select Batch</h5>" +
        '<div class="row g-4 g-lg-5">';
      divData.batches.forEach(function (b) {
        var totalStudents = b.groups.reduce(function (sum, g) { return sum + g.members.length; }, 0);
        html4 +=
          '<div class="col-md-4">' +
            '<div class="vit-drill-card" data-select-batch="' + b.id + '">' +
              '<div class="vit-drill-icon"><i class="bi bi-people"></i></div>' +
              "<h6>" + b.label + "</h6>" +
              "<small>" + b.groups.length + " Groups &middot; " + totalStudents + " Students</small>" +
            "</div>" +
          "</div>";
      });
      html4 += "</div>";
      $content.html(html4);
      return;
    }

    // ---------- LEVEL 5: choose Group ----------
    if (!academicsState.group) {
      var batchData = ACADEMICS[academicsState.year][academicsState.track][academicsState.div]
        .batches.find(function (b) { return b.id === academicsState.batch; });
      var html5 = backButtonHtml() +
        '<h5 class="vit-grid-heading">' + batchData.label + ": Select Group</h5>" +
        '<div class="row g-4 g-lg-5">';
      batchData.groups.forEach(function (g) {
        html5 +=
          '<div class="col-sm-6 col-lg-4">' +
            '<div class="vit-group-card" data-select-group="' + g.id + '">' +
              '<span class="vit-group-badge">' + g.label + ((g.real || g.rosterReal) ? ' <i class="bi bi-patch-check-fill ms-1" title="Real roster"></i>' : "") + "</span>" +
              "<h6>" + g.projectTitle + "</h6>" +
              '<div class="vit-group-meta"><i class="bi bi-person-fill me-1"></i>' + g.members.length + " Members" +
                (g.guide ? " &middot; " + g.guide : "") + "</div>" +
            "</div>" +
          "</div>";
      });
      html5 += "</div>";
      $content.html(html5);
      return;
    }

    // ---------- LEVEL 6: Group detail (members) ----------
    var batchData2 = ACADEMICS[academicsState.year][academicsState.track][academicsState.div]
      .batches.find(function (b) { return b.id === academicsState.batch; });
    var groupData = batchData2.groups.find(function (g) { return g.id === academicsState.group; });
    var trackLabel6 = TRACKS.find(function (t) { return t.code === academicsState.track; }).label;

    var rows = "";
    groupData.members.forEach(function (m, idx) {
      var initials = m.name.split(" ").map(function (n) { return n[0]; }).join("");
      rows +=
        "<tr><td>" + (idx + 1) + "</td>" +
        "<td><span class='vit-member-avatar'>" + initials + "</span>" + m.name + "</td>" +
        "<td>" + m.roll + "</td></tr>";
    });

    var noteHtml;
    if (groupData.real) {
      noteHtml = '<p class="vit-data-note"><i class="bi bi-patch-check-fill me-1"></i>This is the real T.Y. EDI project roster for Division E, provided directly by the student. Mobile numbers and personal email addresses from the source sheet were intentionally left out of this public page for privacy.</p>';
    } else if (groupData.rosterReal) {
      noteHtml = '<p class="vit-data-note"><i class="bi bi-patch-check-fill me-1"></i>Student names and roll numbers here are the real T.Y. Division E roster, reused from the real EDI project groups. Only EDI has a real per-track group list, so the project title above for this track is illustrative, not a real ' + trackLabel6 + ' assignment. Mobile numbers and personal emails are intentionally left out for privacy.</p>';
    } else {
      noteHtml = '<p class="vit-data-note"><i class="bi bi-info-circle me-1"></i>Roster shown is sample/placeholder data generated for this classwork demo; project titles are drawn from the official CSE (AI&amp;ML) syllabus course-project lists.</p>';
    }

    var html6 = backButtonHtml() +
      '<div class="vit-group-detail-card">' +
        "<h4>" + groupData.label + ": " + YEAR_LABELS[academicsState.year] + ", Division " + academicsState.div + "</h4>" +
        '<div class="vit-project-title"><i class="bi bi-lightbulb-fill me-1"></i>' + groupData.projectTitle + "</div>" +
        '<div class="small opacity-75 mt-2">' + trackLabel6 + " &middot; " + batchData2.label + " &middot; " + groupData.members.length + " Members" +
          (groupData.guide ? " &middot; Guide: " + groupData.guide : "") + "</div>" +
      "</div>" +
      '<div class="table-responsive">' +
        '<table class="table vit-member-table align-middle">' +
          "<thead><tr><th style='width:8%'>#</th><th>Student Name</th><th>Roll No.</th></tr></thead>" +
          "<tbody>" + rows + "</tbody>" +
        "</table>" +
      "</div>" +
      noteHtml;

    $content.html(html6);
  }

  // Event delegation for all drill-down clicks -> push a new hash for
  // each choice, so every click is its own Back/Forward-able step.
  $(document).on("click", "[data-select-year]", function () {
    goTo(academicsHash({ year: $(this).data("select-year") }));
  });
  $(document).on("click", "[data-select-track]", function () {
    goTo(academicsHash({ year: academicsState.year, track: $(this).data("select-track") }));
  });
  $(document).on("click", "[data-select-div]", function () {
    goTo(academicsHash({ year: academicsState.year, track: academicsState.track, div: $(this).data("select-div") }));
  });
  $(document).on("click", "[data-select-batch]", function () {
    goTo(academicsHash({ year: academicsState.year, track: academicsState.track, div: academicsState.div, batch: $(this).data("select-batch") }));
  });
  $(document).on("click", "[data-select-group]", function () {
    goTo(academicsHash({ year: academicsState.year, track: academicsState.track, div: academicsState.div, batch: academicsState.batch, group: $(this).data("select-group") }));
  });

  /* ======================================================================
     INIT
     ====================================================================== */
  renderHome();
  renderAbout();
  renderStudy();
  renderFaculty();
  renderStudentResearch();
  renderResearch();
  handleHashChange();
});
