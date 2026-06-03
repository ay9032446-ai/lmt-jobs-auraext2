// gopla 56 Main Application Logic

document.addEventListener("DOMContentLoaded", () => {
  // --- STATE ---
  let jobs = JSON.parse(localStorage.getItem("cf_jobs")) || initialJobs;
  let appliedJobIds = JSON.parse(localStorage.getItem("cf_applied_jobs")) || [];
  let completedDsaIds = JSON.parse(localStorage.getItem("cf_dsa_completed")) || [];
  let userResponses = JSON.parse(localStorage.getItem("cf_user_responses")) || {};

  let activeView = "dashboard";
  let activePrepSubject = "aptitude";
  let selectedJobId = jobs[0]?.id || "";
  let activeDsaFilter = "all";
  let activeDsaStatusFilter = "all";
  let activeCompanyId = "";

  // --- UI ELEMENTS ---
  const navItems = document.querySelectorAll(".nav-item");
  const viewSections = document.querySelectorAll(".view-section");
  const mobileHeader = document.querySelector(".mobile-header");
  const menuToggleBtn = document.getElementById("menu-toggle-btn");
  const appSidebar = document.getElementById("app-sidebar");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");

  // Dashboard elements
  const dashAppliedCount = document.getElementById("dash-applied-count");
  const dashDsaCount = document.getElementById("dash-dsa-count");
  const dashQuizScore = document.getElementById("dash-quiz-score");
  const dashRecentJobs = document.getElementById("dash-recent-jobs");
  const dashCircleProgressBar = document.getElementById("dash-circle-progress-bar");
  const dashCircleProgressText = document.getElementById("dash-circle-progress-text");
  const dashViewAllJobs = document.getElementById("dash-view-all-jobs");
  const dashGoDsa = document.getElementById("dash-go-dsa");

  // Job portal elements
  const jobListContainer = document.getElementById("job-list-container");
  const jobDetailContainer = document.getElementById("job-detail-container");
  const jobSearchInput = document.getElementById("job-search-input");
  const jobFilterType = document.getElementById("job-filter-type");
  const jobFilterExp = document.getElementById("job-filter-exp");
  const btnPostJob = document.getElementById("btn-post-job");

  // Prep elements
  const prepTabsNav = document.getElementById("prep-tabs-nav");
  const prepNotesContainer = document.getElementById("prep-notes-container");
  const prepPracticeContainer = document.getElementById("prep-practice-container");

  // Company elements
  const companiesListWorkspace = document.getElementById("companies-list-workspace");
  const companiesGridContainer = document.getElementById("companies-grid-container");
  const companyDetailsWorkspace = document.getElementById("company-details-workspace");
  const companyBackBtn = document.getElementById("company-back-btn");
  const compDetailName = document.getElementById("comp-detail-name");
  const compRoundsContainer = document.getElementById("comp-rounds-container");
  const compSyllabusContainer = document.getElementById("comp-syllabus-container");
  const compEligibilityContainer = document.getElementById("comp-eligibility-container");
  const compTipsContainer = document.getElementById("comp-tips-container");

  // DSA elements
  const dsaSheetCircleProgress = document.getElementById("dsa-sheet-circle-progress");
  const dsaSheetProgressText = document.getElementById("dsa-sheet-progress-text");
  const dsaSheetRatio = document.getElementById("dsa-sheet-ratio");
  const dsaEasyCount = document.getElementById("dsa-easy-count");
  const dsaMediumCount = document.getElementById("dsa-medium-count");
  const dsaHardCount = document.getElementById("dsa-hard-count");
  const dsaSheetFilters = document.getElementById("dsa-sheet-filters");
  const dsaSheetStatusFilters = document.getElementById("dsa-sheet-status-filters");
  const dsaSearchInput = document.getElementById("dsa-search-input");
  const dsaSheetTbody = document.getElementById("dsa-sheet-tbody");

  // Modals
  const applyJobModal = document.getElementById("apply-job-modal");
  const applyModalClose = document.getElementById("apply-modal-close");
  const applyCancelBtn = document.getElementById("apply-cancel-btn");
  const applyJobForm = document.getElementById("apply-job-form");
  const applyJobIdInput = document.getElementById("apply-job-id");
  const modalJobTitle = document.getElementById("modal-job-title");
  const modalJobCompany = document.getElementById("modal-job-company");
  const resumeDragDrop = document.getElementById("resume-drag-drop");
  const applyResumeFile = document.getElementById("apply-resume-file");
  const selectedFileLabel = document.getElementById("selected-file-label");

  const postJobModalOverlay = document.getElementById("post-job-modal-overlay");
  const postModalClose = document.getElementById("post-modal-close");
  const postCancelBtn = document.getElementById("post-cancel-btn");
  const postJobForm = document.getElementById("post-job-form");

  // --- HELPER: TOAST NOTIFICATIONS ---
  function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    // Select icon based on type
    let icon = "";
    if (type === "success") {
      icon = `<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:var(--accent-emerald);"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`;
    } else if (type === "error") {
      icon = `<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:var(--accent-rose);"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>`;
    } else {
      icon = `<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:var(--accent-indigo);"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>`;
    }

    toast.innerHTML = `
      ${icon}
      <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = "slideInLeft 0.3s cubic-bezier(0.4, 0, 0.2, 1) reverse";
      toast.addEventListener("animationend", () => {
        toast.remove();
      });
    }, 3000);
  }

  // --- ROUTING / VIEW NAVIGATION ---
  function switchView(viewName) {
    activeView = viewName;
    
    // Toggle active classes on side navigation links
    navItems.forEach(item => {
      if (item.getAttribute("data-view") === viewName) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    // Toggle view elements visibility
    viewSections.forEach(section => {
      if (section.id === `view-${viewName}`) {
        section.classList.add("active");
      } else {
        section.classList.remove("active");
      }
    });

    // On mobile, close drawer when clicking a link
    appSidebar.classList.remove("drawer-open");
    sidebarBackdrop.classList.remove("active");

    // Perform specific render calls based on view
    if (viewName === "dashboard") {
      renderDashboard();
    } else if (viewName === "jobs") {
      renderJobsPortal();
    } else if (viewName === "prep") {
      renderPrepHub();
    } else if (viewName === "companies") {
      renderCompanies();
    } else if (viewName === "dsa") {
      renderDsaSheet();
    }
  }

  // Setup sidebar click listeners
  navItems.forEach(item => {
    item.addEventListener("click", (e) => {
      const view = item.getAttribute("data-view");
      switchView(view);
    });
  });

  // Mobile Drawer Toggle
  menuToggleBtn.addEventListener("click", () => {
    appSidebar.classList.add("drawer-open");
    sidebarBackdrop.classList.add("active");
  });

  sidebarBackdrop.addEventListener("click", () => {
    appSidebar.classList.remove("drawer-open");
    sidebarBackdrop.classList.remove("active");
  });


  // --- VIEW RENDERING: DASHBOARD ---
  function renderDashboard() {
    // 1. Set Stat indicators
    dashAppliedCount.textContent = appliedJobIds.length;
    
    // Compute DSA progress ratios
    const dsaTotal = initialDsaSheetData.length;
    const dsaDone = completedDsaIds.length;
    dashDsaCount.textContent = `${dsaDone} / ${dsaTotal}`;
    
    const dsaPct = dsaTotal > 0 ? Math.round((dsaDone / dsaTotal) * 100) : 0;
    dashCircleProgressText.textContent = `${dsaPct}%`;
    
    // Update SVG dash-offset (radius is 30, circumference is ~188.4)
    const dashOffset = 188.4 - (dsaPct / 100) * 188.4;
    dashCircleProgressBar.style.strokeDashoffset = dashOffset;

    // Compute quiz scores
    // Total questions across all sections
    let totalQuestions = 0;
    let correctAnswers = 0;
    Object.keys(initialPrepData).forEach(subj => {
      initialPrepData[subj].practice.forEach(q => {
        totalQuestions++;
        if (userResponses[q.id] !== undefined) {
          if (userResponses[q.id] === q.correctIndex) {
            correctAnswers++;
          }
        }
      });
    });
    dashQuizScore.textContent = `${correctAnswers} / ${totalQuestions}`;

    // 2. Render recent jobs (Limit to 3)
    dashRecentJobs.innerHTML = "";
    const recentJobs = jobs.slice(0, 3);
    
    if (recentJobs.length === 0) {
      dashRecentJobs.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;">No jobs posted yet.</p>`;
      return;
    }

    recentJobs.forEach(job => {
      const isApplied = appliedJobIds.includes(job.id);
      const initials = job.company.substring(0, 2).toUpperCase();
      const div = document.createElement("div");
      div.className = "mini-job-card";
      div.innerHTML = `
        <div class="mini-job-left">
          <div class="company-badge" style="background: ${job.logoColor || 'var(--grad-primary)'}">${initials}</div>
          <div>
            <div class="job-meta-title">${job.title}</div>
            <div class="job-meta-desc">${job.company} &bull; ${job.location}</div>
          </div>
        </div>
        <div>
          ${isApplied 
            ? `<span class="badge badge-emerald">Applied</span>` 
            : `<button class="btn btn-secondary btn-small apply-trigger-btn" data-id="${job.id}">Apply</button>`
          }
        </div>
      `;
      
      // Bind click triggers for applying
      const applyBtn = div.querySelector(".apply-trigger-btn");
      if (applyBtn) {
        applyBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openApplyModal(job.id);
        });
      }
      
      // Card click takes user to Jobs tab and focuses on the job
      div.addEventListener("click", () => {
        selectedJobId = job.id;
        switchView("jobs");
      });

      dashRecentJobs.appendChild(div);
    });
  }

  // Dashboard navigation shortcuts
  dashViewAllJobs.addEventListener("click", () => switchView("jobs"));
  dashGoDsa.addEventListener("click", () => switchView("dsa"));


  // --- VIEW RENDERING: JOB PORTAL ---
  function renderJobsPortal() {
    const query = jobSearchInput.value.toLowerCase().trim();
    const typeFilter = jobFilterType.value;
    const expFilter = jobFilterExp.value;

    // Filter Jobs
    const filteredJobs = jobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(query) || job.company.toLowerCase().includes(query) || job.description.toLowerCase().includes(query);
      const matchesType = typeFilter === "all" || job.type === typeFilter;
      const matchesExp = expFilter === "all" || job.experience === expFilter;
      return matchesSearch && matchesType && matchesExp;
    });

    // Render list (Left Pane)
    jobListContainer.innerHTML = "";
    if (filteredJobs.length === 0) {
      jobListContainer.innerHTML = `<div style="text-align:center; padding:3rem; color:var(--text-muted);">No matching jobs found.</div>`;
      jobDetailContainer.innerHTML = `
        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; text-align:center; color:var(--text-muted);">
          <svg viewBox="0 0 24 24" style="width: 80px; height: 80px; fill: currentColor; opacity: 0.3; margin-bottom:1.5rem;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
          <h3 style="font-weight:500;">No Job Selected</h3>
        </div>
      `;
      return;
    }

    filteredJobs.forEach(job => {
      const isSelected = job.id === selectedJobId;
      const isApplied = appliedJobIds.includes(job.id);
      const initials = job.company.substring(0, 2).toUpperCase();
      
      const card = document.createElement("div");
      card.className = `job-card ${isSelected ? 'active' : ''}`;
      card.innerHTML = `
        <div class="job-card-header">
          <div>
            <h3 style="font-size:1.15rem; color:var(--text-primary);">${job.title}</h3>
            <span style="color:var(--text-secondary); font-size:0.9rem; margin-top:2px; display:inline-block;">${job.company}</span>
          </div>
          <div class="company-badge" style="background: ${job.logoColor || 'var(--grad-primary)'}; width:36px; height:36px; font-size:0.9rem; flex-shrink:0;">${initials}</div>
        </div>
        <div class="job-card-meta">
          <span class="badge badge-indigo">${job.type}</span>
          <span class="badge badge-gray">${job.location}</span>
          <span class="badge badge-gray">${job.experience}</span>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.5rem;">
          <span style="font-weight:600; color:var(--text-primary); font-size:0.85rem;">${job.salary}</span>
          ${isApplied ? `<span class="badge badge-emerald">Applied</span>` : ""}
        </div>
      `;

      card.addEventListener("click", () => {
        selectedJobId = job.id;
        renderJobsPortal(); // Refresh selection visual
      });

      jobListContainer.appendChild(card);
    });

    // Handle Right Pane rendering (Selected Job Details)
    const selectedJob = jobs.find(j => j.id === selectedJobId) || filteredJobs[0];
    if (selectedJob) {
      selectedJobId = selectedJob.id;
      const isApplied = appliedJobIds.includes(selectedJob.id);
      const initials = selectedJob.company.substring(0, 2).toUpperCase();

      let requirementsHtml = "";
      selectedJob.requirements.forEach(req => {
        requirementsHtml += `<li>${req}</li>`;
      });

      jobDetailContainer.innerHTML = `
        <div class="detail-header">
          <div class="detail-logo" style="background: ${selectedJob.logoColor || 'var(--grad-primary)'}">${initials}</div>
          <div class="detail-title-group">
            <h2>${selectedJob.title}</h2>
            <p style="color:var(--text-secondary); font-size:1.05rem; margin-top:4px;">${selectedJob.company} &bull; ${selectedJob.location}</p>
          </div>
        </div>

        <div class="detail-meta-list">
          <div class="detail-meta-item">
            <svg viewBox="0 0 24 24"><path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>
            <div class="detail-meta-text">
              <span class="detail-meta-label">Salary Package</span>
              <span class="detail-meta-val">${selectedJob.salary}</span>
            </div>
          </div>

          <div class="detail-meta-item">
            <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            <div class="detail-meta-text">
              <span class="detail-meta-label">Experience</span>
              <span class="detail-meta-val">${selectedJob.experience}</span>
            </div>
          </div>

          <div class="detail-meta-item">
            <svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>
            <div class="detail-meta-text">
              <span class="detail-meta-label">Date Posted</span>
              <span class="detail-meta-val">${selectedJob.postedDate}</span>
            </div>
          </div>
        </div>

        <div>
          <h3 style="font-size:1.2rem; margin-bottom:0.5rem; color:var(--text-primary);">Role Description</h3>
          <p style="color:var(--text-secondary); line-height:1.6; font-size:0.95rem;">${selectedJob.description}</p>
        </div>

        <div>
          <h3 style="font-size:1.2rem; margin-bottom:0.5rem; color:var(--text-primary);">Requirements & Skills</h3>
          <ul class="requirement-list">
            ${requirementsHtml}
          </ul>
        </div>

        <div style="margin-top: 1.5rem; border-top: 1px solid var(--border-color); padding-top: 1.5rem; display:flex; justify-content:flex-end;">
          ${isApplied 
            ? `<button class="btn btn-success" style="cursor:default;" disabled>
                 <svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:currentColor;"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                 Application Submitted
               </button>` 
            : `<button class="btn btn-primary" id="detail-apply-btn">Apply Now</button>`
          }
        </div>
      `;

      // Bind apply action
      const dApplyBtn = document.getElementById("detail-apply-btn");
      if (dApplyBtn) {
        dApplyBtn.addEventListener("click", () => {
          openApplyModal(selectedJob.id);
        });
      }
    }
  }

  // Hook filters up to trigger rerendering
  jobSearchInput.addEventListener("input", renderJobsPortal);
  jobFilterType.addEventListener("change", renderJobsPortal);
  jobFilterExp.addEventListener("change", renderJobsPortal);


  // --- JOB APPLY FORM MODAL ---
  function openApplyModal(jobId) {
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;

    applyJobIdInput.value = jobId;
    modalJobTitle.textContent = job.title;
    modalJobCompany.textContent = `at ${job.company}`;
    
    // Reset file uploads
    applyResumeFile.value = "";
    selectedFileLabel.style.display = "none";
    
    applyJobModal.classList.add("active");
  }

  function closeApplyModal() {
    applyJobModal.classList.remove("active");
  }

  applyModalClose.addEventListener("click", closeApplyModal);
  applyCancelBtn.addEventListener("click", closeApplyModal);
  
  // Drag and Drop Resume handlers
  resumeDragDrop.addEventListener("click", () => {
    applyResumeFile.click();
  });

  applyResumeFile.addEventListener("change", (e) => {
    if (e.target.files.length > 0) {
      selectedFileLabel.textContent = `Selected: ${e.target.files[0].name}`;
      selectedFileLabel.style.display = "block";
    }
  });

  resumeDragDrop.addEventListener("dragover", (e) => {
    e.preventDefault();
    resumeDragDrop.classList.add("dragover");
  });

  resumeDragDrop.addEventListener("dragleave", () => {
    resumeDragDrop.classList.remove("dragover");
  });

  resumeDragDrop.addEventListener("drop", (e) => {
    e.preventDefault();
    resumeDragDrop.classList.remove("dragover");
    if (e.dataTransfer.files.length > 0) {
      applyResumeFile.files = e.dataTransfer.files;
      selectedFileLabel.textContent = `Selected: ${e.dataTransfer.files[0].name}`;
      selectedFileLabel.style.display = "block";
    }
  });

  applyJobForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const jobId = applyJobIdInput.value;
    
    if (!appliedJobIds.includes(jobId)) {
      appliedJobIds.push(jobId);
      localStorage.setItem("cf_applied_jobs", JSON.stringify(appliedJobIds));
      
      showToast("Application submitted successfully!", "success");
      closeApplyModal();
      
      // Update UI displays
      if (activeView === "dashboard") renderDashboard();
      if (activeView === "jobs") renderJobsPortal();
    }
  });


  // --- POST JOB FORM MODAL ---
  btnPostJob.addEventListener("click", () => {
    postJobForm.reset();
    postJobModalOverlay.classList.add("active");
  });

  function closePostModal() {
    postJobModalOverlay.classList.remove("active");
  }

  postModalClose.addEventListener("click", closePostModal);
  postCancelBtn.addEventListener("click", closePostModal);

  postJobForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const title = document.getElementById("post-title").value.trim();
    const company = document.getElementById("post-company").value.trim();
    const location = document.getElementById("post-location").value.trim();
    const type = document.getElementById("post-type").value;
    const salary = document.getElementById("post-salary").value.trim();
    const experience = document.getElementById("post-experience").value.trim();
    const category = document.getElementById("post-category").value;
    const description = document.getElementById("post-description").value.trim();
    const reqText = document.getElementById("post-requirements").value.trim();
    
    const requirements = reqText.split("\n").map(l => l.trim()).filter(l => l.length > 0);

    // Create unique id
    const newId = `job-custom-${Date.now()}`;

    // Select a gradient background color for the company logo block
    const gradients = [
      "linear-gradient(135deg, #10b981, #06b6d4)",
      "linear-gradient(135deg, #6366f1, #a855f7)",
      "linear-gradient(135deg, #f59e0b, #fbbf24)",
      "linear-gradient(135deg, #ec4899, #f43f5e)",
      "linear-gradient(135deg, #3b82f6, #2563eb)"
    ];
    const randomGrad = gradients[Math.floor(Math.random() * gradients.length)];

    const newJob = {
      id: newId,
      title,
      company,
      location,
      type,
      salary,
      experience,
      description,
      requirements,
      postedDate: "Just now",
      category,
      logoColor: randomGrad
    };

    jobs.unshift(newJob); // Put it at the beginning
    localStorage.setItem("cf_jobs", JSON.stringify(jobs));

    showToast(`Job opening for ${title} published!`, "success");
    closePostModal();
    
    selectedJobId = newId;
    renderJobsPortal();
  });


  // --- VIEW RENDERING: PREPARATION HUB ---
  function renderPrepHub() {
    // 1. Highlight current active subject tab button
    const tabs = prepTabsNav.querySelectorAll(".prep-tab-btn");
    tabs.forEach(btn => {
      if (btn.getAttribute("data-subject") === activePrepSubject) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    const activeSubjectData = initialPrepData[activePrepSubject];

    // 2. Render Notes list (Accordions)
    prepNotesContainer.innerHTML = "";
    activeSubjectData.notes.forEach((note, index) => {
      const accordion = document.createElement("div");
      accordion.className = "accordion-item";
      accordion.innerHTML = `
        <div class="accordion-header">
          <span>${note.title}</span>
          <svg class="accordion-icon" viewBox="0 0 24 24"><path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"/></svg>
        </div>
        <div class="accordion-content">
          ${note.content}
        </div>
      `;

      accordion.querySelector(".accordion-header").addEventListener("click", () => {
        // Toggle open/close on this accordion
        const isOpen = accordion.classList.contains("open");
        
        // Option: close all others (optional, let's just close others for an extremely neat look)
        prepNotesContainer.querySelectorAll(".accordion-item").forEach(item => {
          item.classList.remove("open");
        });

        if (!isOpen) {
          accordion.classList.add("open");
        }
      });

      // Expand the first note by default
      if (index === 0) {
        accordion.classList.add("open");
      }

      prepNotesContainer.appendChild(accordion);
    });

    // 3. Render Quiz Problems
    prepPracticeContainer.innerHTML = "";
    if (activeSubjectData.practice.length === 0) {
      prepPracticeContainer.innerHTML = `<p style="color:var(--text-muted);font-size:0.95rem;">No practice questions for this topic.</p>`;
      return;
    }

    activeSubjectData.practice.forEach((quiz, index) => {
      const solvedAnsIndex = userResponses[quiz.id];
      const isSolved = solvedAnsIndex !== undefined;

      const card = document.createElement("div");
      card.className = "quiz-card";
      
      let optionsHtml = "";
      quiz.options.forEach((opt, oIndex) => {
        // Visual class definitions
        let statusClass = "";
        if (isSolved) {
          if (oIndex === quiz.correctIndex) {
            statusClass = "correct";
          } else if (oIndex === solvedAnsIndex) {
            statusClass = "incorrect";
          }
        }
        
        const letters = ["A", "B", "C", "D"];
        optionsHtml += `
          <div class="quiz-option ${statusClass}" data-index="${oIndex}">
            <div class="quiz-option-letter">${letters[oIndex]}</div>
            <span>${opt}</span>
          </div>
        `;
      });

      // Explanation state
      let expDisplay = "none";
      let expClass = "";
      if (isSolved) {
        expDisplay = "block";
        if (solvedAnsIndex === quiz.correctIndex) {
          expClass = "";
        } else {
          expClass = "incorrect-state";
        }
      }

      card.innerHTML = `
        <div class="quiz-header">
          <span style="font-size: 0.8rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.5px;">Practice Question ${index + 1}</span>
          ${isSolved 
            ? (solvedAnsIndex === quiz.correctIndex 
                ? `<span class="badge badge-emerald">Correct</span>` 
                : `<span class="badge badge-danger">Incorrect</span>`)
            : `<span class="badge badge-gray">Unsolved</span>`
          }
        </div>
        <div class="quiz-question">${quiz.question}</div>
        <div class="quiz-options">
          ${optionsHtml}
        </div>
        <div class="quiz-explanation-card ${expClass}" style="display: ${expDisplay}">
          <div class="quiz-explanation-title">
            <svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:currentColor;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            ${solvedAnsIndex === quiz.correctIndex ? 'Correct Answer Explanation' : 'Explanation (Incorrect Selection)'}
          </div>
          <div class="quiz-explanation-text">${quiz.explanation}</div>
        </div>
      `;

      // Set options event click listener if not solved
      const optionsElements = card.querySelectorAll(".quiz-option");
      optionsElements.forEach(optEl => {
        optEl.addEventListener("click", () => {
          if (userResponses[quiz.id] !== undefined) return; // Already solved

          const selectedIdx = parseInt(optEl.getAttribute("data-index"));
          userResponses[quiz.id] = selectedIdx;
          localStorage.setItem("cf_user_responses", JSON.stringify(userResponses));

          // Play success/failure toast
          if (selectedIdx === quiz.correctIndex) {
            showToast("Correct Answer!", "success");
          } else {
            showToast("Oops, that answer is incorrect.", "error");
          }

          // Rerender the prep hub view to display explanations and update score colors
          renderPrepHub();
        });
      });

      prepPracticeContainer.appendChild(card);
    });
  }

  // Hook Subject Tabs navigation clicks
  prepTabsNav.addEventListener("click", (e) => {
    const tabBtn = e.target.closest(".prep-tab-btn");
    if (tabBtn) {
      activePrepSubject = tabBtn.getAttribute("data-subject");
      renderPrepHub();
    }
  });


  // --- VIEW RENDERING: COMPANIES ---
  function renderCompanies() {
    companiesGridContainer.innerHTML = "";
    
    initialCompanyData.forEach(comp => {
      const initials = comp.name.substring(0, 2).toUpperCase();
      const div = document.createElement("div");
      div.className = "glass-card company-card";
      
      div.innerHTML = `
        <div class="company-card-header">
          <div class="company-card-logo" style="background: ${comp.logoColor || 'var(--grad-primary)'}">${initials}</div>
          <span class="company-card-name">${comp.name}</span>
        </div>
        <div class="company-card-info">
          <span>Difficulty: <strong style="color: ${comp.difficulty === 'Hard' ? 'var(--accent-rose)' : 'var(--accent-amber)'}">${comp.difficulty}</strong></span>
          <span>Rounds: <strong>${comp.examPattern.rounds.length} Steps</strong></span>
        </div>
      `;

      div.addEventListener("click", () => {
        openCompanyDetailWorkspace(comp.id);
      });

      companiesGridContainer.appendChild(div);
    });
  }

  function openCompanyDetailWorkspace(compId) {
    activeCompanyId = compId;
    const company = initialCompanyData.find(c => c.id === compId);
    if (!company) return;

    compDetailName.textContent = company.name;

    // Render Rounds List
    compRoundsContainer.innerHTML = "";
    company.examPattern.rounds.forEach((round, index) => {
      // Split round title and description by "-"
      const parts = round.split(" - ");
      const title = parts[0] || `Round ${index + 1}`;
      const desc = parts[1] || "";

      const item = document.createElement("div");
      item.className = "round-step";
      item.innerHTML = `
        <div class="round-number">${index + 1}</div>
        <div class="round-info">
          <div class="round-info-title">${title}</div>
          ${desc ? `<div class="round-info-desc">${desc}</div>` : ""}
        </div>
      `;
      compRoundsContainer.appendChild(item);
    });

    // Render Syllabus breakdown
    compSyllabusContainer.innerHTML = "";
    Object.keys(company.syllabus).forEach(sect => {
      const row = document.createElement("div");
      const cleanTitle = sect === "dsa" ? "Algorithms & Data Structures" : sect === "systemDesign" ? "System Design" : "Core Fundamentals";
      row.innerHTML = `
        <div style="font-weight: 600; font-size: 0.95rem; color:var(--text-primary); text-transform:capitalize; margin-bottom:0.25rem;">${cleanTitle}</div>
        <div style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5;">${company.syllabus[sect]}</div>
      `;
      compSyllabusContainer.appendChild(row);
    });

    // Render Eligibility criteria
    compEligibilityContainer.innerHTML = `
      <li><strong>CGPA/Marks Cutoff:</strong> ${company.eligibility.cgpa}</li>
      <li><strong>Degree:</strong> ${company.eligibility.degree}</li>
      <li><strong>Backlogs:</strong> ${company.eligibility.backlogs}</li>
    `;

    // Render tips
    compTipsContainer.innerHTML = "";
    company.tips.forEach(tip => {
      const li = document.createElement("li");
      li.textContent = tip;
      compTipsContainer.appendChild(li);
    });

    // Toggle Workspace views
    companiesListWorkspace.style.display = "none";
    companyDetailsWorkspace.classList.add("active");
  }

  // Back button on company workspace
  companyBackBtn.addEventListener("click", () => {
    companyDetailsWorkspace.classList.remove("active");
    companiesListWorkspace.style.display = "block";
    renderCompanies();
  });


  // --- VIEW RENDERING: DSA SHEET ---
  function renderDsaSheet() {
    const query = dsaSearchInput.value.toLowerCase().trim();

    // 1. Filter problems
    const filteredProblems = initialDsaSheetData.filter(prob => {
      const matchesSearch = prob.title.toLowerCase().includes(query) || prob.topic.toLowerCase().includes(query);
      const matchesTopic = activeDsaFilter === "all" || prob.topic === activeDsaFilter;
      
      const isCompleted = completedDsaIds.includes(prob.id);
      const matchesStatus = activeDsaStatusFilter === "all" || 
                           (activeDsaStatusFilter === "completed" && isCompleted) ||
                           (activeDsaStatusFilter === "pending" && !isCompleted);
      
      return matchesSearch && matchesTopic && matchesStatus;
    });

    // 2. Render rows
    dsaSheetTbody.innerHTML = "";
    if (filteredProblems.length === 0) {
      dsaSheetTbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:3rem; color:var(--text-muted);">No matching problems found.</td></tr>`;
    } else {
      filteredProblems.forEach(prob => {
        const isCompleted = completedDsaIds.includes(prob.id);
        const trClass = isCompleted ? "completed-row" : "";
        
        let diffColor = "var(--accent-emerald)";
        if (prob.difficulty === "Medium") diffColor = "var(--accent-amber)";
        if (prob.difficulty === "Hard") diffColor = "var(--accent-rose)";

        const tr = document.createElement("tr");
        tr.className = trClass;
        tr.innerHTML = `
          <td>
            <label class="checkbox-container">
              <input type="checkbox" class="dsa-checkbox" data-id="${prob.id}" ${isCompleted ? 'checked' : ''}>
              <span class="checkbox-checkmark"></span>
            </label>
          </td>
          <td>
            <div style="font-weight: 600; color:var(--text-primary);">${prob.title}</div>
            <div style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">
              <a href="${prob.leetcodeUrl}" target="_blank" class="dsa-leetcode-link">
                Solve on LeetCode
                <svg viewBox="0 0 24 24"><path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41 9.83-9.83V10h2V3h-7z"/></svg>
              </a>
            </div>
          </td>
          <td><span class="badge badge-gray">${prob.topic}</span></td>
          <td><span style="color: ${diffColor}; font-weight:600; font-size:0.85rem;">${prob.difficulty}</span></td>
          <td>
            <button class="dsa-expand-btn" data-id="${prob.id}">
              <span>View Guide</span>
              <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
            </button>
          </td>
        `;

        // Create inline notes detail row
        const noteTr = document.createElement("tr");
        noteTr.className = "dsa-note-row";
        noteTr.id = `dsa-note-row-${prob.id}`;
        noteTr.innerHTML = `
          <td colspan="5" class="dsa-note-content">
            <strong style="color:var(--text-primary); display:block; margin-bottom:4px;">Approach & Key Concept:</strong>
            ${prob.notes}
          </td>
        `;

        // Handle Guide notes expand toggle
        const expandBtn = tr.querySelector(".dsa-expand-btn");
        expandBtn.addEventListener("click", () => {
          const isOpen = noteTr.classList.contains("active");
          
          // Close other opened guide rows
          dsaSheetTbody.querySelectorAll(".dsa-note-row").forEach(r => r.classList.remove("active"));
          dsaSheetTbody.querySelectorAll(".dsa-expand-btn").forEach(b => b.classList.remove("active"));

          if (!isOpen) {
            noteTr.classList.add("active");
            expandBtn.classList.add("active");
          }
        });

        // Handle checkbox toggling
        const checkbox = tr.querySelector(".dsa-checkbox");
        checkbox.addEventListener("change", (e) => {
          const id = checkbox.getAttribute("data-id");
          if (checkbox.checked) {
            if (!completedDsaIds.includes(id)) {
              completedDsaIds.push(id);
              showToast(`Completed: ${prob.title}`, "success");
            }
          } else {
            completedDsaIds = completedDsaIds.filter(cid => cid !== id);
          }

          localStorage.setItem("cf_dsa_completed", JSON.stringify(completedDsaIds));
          updateDsaSheetStats();
        });

        dsaSheetTbody.appendChild(tr);
        dsaSheetTbody.appendChild(noteTr);
      });
    }

    updateDsaSheetStats();
  }

  function updateDsaSheetStats() {
    const totalCount = initialDsaSheetData.length;
    const completedCount = completedDsaIds.length;
    const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    dsaSheetProgressText.textContent = `${pct}%`;
    dsaSheetRatio.textContent = `${completedCount} / ${totalCount}`;

    // SVG dash-offset (radius is 32, circumference is 201)
    const dashOffset = 201 - (pct / 100) * 201;
    dsaSheetCircleProgress.style.strokeDashoffset = dashOffset;

    // Difficulty breakdown count
    let easyCount = 0;
    let mediumCount = 0;
    let hardCount = 0;

    completedDsaIds.forEach(id => {
      const prob = initialDsaSheetData.find(p => p.id === id);
      if (prob) {
        if (prob.difficulty === "Easy") easyCount++;
        else if (prob.difficulty === "Medium") mediumCount++;
        else if (prob.difficulty === "Hard") hardCount++;
      }
    });

    dsaEasyCount.textContent = easyCount;
    dsaMediumCount.textContent = mediumCount;
    dsaHardCount.textContent = hardCount;
  }

  // Hook topic filter pills clicks
  dsaSheetFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".dsa-filter-pill");
    if (pill) {
      dsaSheetFilters.querySelectorAll(".dsa-filter-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeDsaFilter = pill.getAttribute("data-filter");
      renderDsaSheet();
    }
  });

  // Hook status filter pills clicks
  dsaSheetStatusFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".dsa-filter-pill");
    if (pill) {
      dsaSheetStatusFilters.querySelectorAll(".dsa-filter-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeDsaStatusFilter = pill.getAttribute("data-status");
      renderDsaSheet();
    }
  });

  // Hook search bar typing
  dsaSearchInput.addEventListener("input", renderDsaSheet);


  // --- INITIALIZATION ---
  // Default routing startup
  switchView("dashboard");
});
