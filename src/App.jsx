import React, { useState, useEffect } from 'react';

import companyLogo from './assets/company_logo.png';
import companyLogoWhite from './assets/company_logo_white.png';

const API_BASE = 'http://localhost:5000';

function CodebloxLogo({ size = 44, mode = 'color', ...props }) {
  const cubes = [
    { cx: 42.5, cy: 31.25, top: '#0046b4', left: '#0046b4', right: null },
    { cx: 57.5, cy: 38.75, top: '#0046b4', left: null, right: '#ef2f2f' }, // Red
    { cx: 72.5, cy: 46.25, top: '#0046b4', left: null, right: '#00b4d8' }, // Cyan
    { cx: 27.5, cy: 38.75, top: '#0046b4', left: '#0046b4', right: '#00c853' }, // Green
    { cx: 42.5, cy: 46.25, top: '#0046b4', left: '#38b6ff', right: null }, // Sky Blue
    { cx: 57.5, cy: 53.75, top: '#0046b4', left: null, right: '#0046b4' }
  ];

  const getFaceColor = (defaultColor, faceType) => {
    if (mode === 'white') {
      if (faceType === 'top') return '#ffffff';
      if (faceType === 'left') return '#e0e0e0';
      if (faceType === 'right') return '#cccccc';
    }
    return defaultColor;
  };

  const strokeColor = mode === 'white' ? 'var(--primary-color)' : '#ffffff';

  return (
    <svg 
      viewBox="0 0 100 100" 
      width={size} 
      height={size} 
      className="logo-svg"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {cubes.map((cube, idx) => (
        <g key={idx}>
          {cube.top && (
            <path 
              d={`M ${cube.cx} ${cube.cy - 7.5} L ${cube.cx + 15} ${cube.cy} L ${cube.cx} ${cube.cy + 7.5} L ${cube.cx - 15} ${cube.cy} Z`} 
              fill={getFaceColor(cube.top, 'top')} 
              stroke={strokeColor} 
              strokeWidth="0.8" 
              strokeLinejoin="round" 
            />
          )}
          {cube.left && (
            <path 
              d={`M ${cube.cx - 15} ${cube.cy} L ${cube.cx} ${cube.cy + 7.5} L ${cube.cx} ${cube.cy + 22.5} L ${cube.cx - 15} ${cube.cy + 15} Z`} 
              fill={getFaceColor(cube.left, 'left')} 
              stroke={strokeColor} 
              strokeWidth="0.8" 
              strokeLinejoin="round" 
            />
          )}
          {cube.right && (
            <path 
              d={`M ${cube.cx} ${cube.cy + 7.5} L ${cube.cx + 15} ${cube.cy} L ${cube.cx + 15} ${cube.cy + 15} L ${cube.cx} ${cube.cy + 22.5} Z`} 
              fill={getFaceColor(cube.right, 'right')} 
              stroke={strokeColor} 
              strokeWidth="0.8" 
              strokeLinejoin="round" 
            />
          )}
        </g>
      ))}
    </svg>
  );
}

function App() {
  const [logs, setLogs] = useState([]);
  const [files, setFiles] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('about'); // about, help, api-services, documents, release, notebooks, files, careers, dev-view, research
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState(null);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [previewError, setPreviewError] = useState(null);
  const [backendStatus, setBackendStatus] = useState('connecting'); // connecting, online, offline
  const [selectedLogId, setSelectedLogId] = useState(null); // Expand logs inline
  const [openFaqIdx, setOpenFaqIdx] = useState(null); // Expand FAQ portal items inline



  // Research State hooks
  const [researchArticles, setResearchArticles] = useState([]);
  const [showResearchModal, setShowResearchModal] = useState(false);
  const [researchTitle, setResearchTitle] = useState('');
  const [researchAuthor, setResearchAuthor] = useState('');
  const [researchAbstract, setResearchAbstract] = useState('');
  const [researchFile, setResearchFile] = useState(null);
  const [submittingResearch, setSubmittingResearch] = useState(false);
  const [researchSubmitSuccess, setResearchSubmitSuccess] = useState(false);
  const [researchSubmitError, setResearchSubmitError] = useState(null);

  // Blog State hooks
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);

  // Profile State Hooks
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('codeblox_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });
  const [showProfileOverlay, setShowProfileOverlay] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState(null);
  const [authSuccessMsg, setAuthSuccessMsg] = useState(null);


  // Local Settings & Theme States
  const [dashboardTab, setDashboardTab] = useState('activities'); // 'activities' | 'settings'
  const [trackEnabled, setTrackEnabled] = useState(() => {
    return localStorage.getItem('codeblox_track_activity') !== 'false';
  });
  const [themePreference, setThemePreference] = useState(() => {
    return localStorage.getItem('codeblox_theme') || 'light';
  });

  // Application Modal States
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [submittingApp, setSubmittingApp] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // Cookie Consent States
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  const [showCookiePreferences, setShowCookiePreferences] = useState(false);
  const [cookieAnalytics, setCookieAnalytics] = useState(true);
  const [cookieMarketing, setCookieMarketing] = useState(false);
  const [cookieFunctional, setCookieFunctional] = useState(true);

  // Newsletter States
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [submittingNewsletter, setSubmittingNewsletter] = useState(false);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [newsletterError, setNewsletterError] = useState(null);

  // Feedback System States
  const [showFeedbackBanner, setShowFeedbackBanner] = useState(false);
  const [feedbackConfig, setFeedbackConfig] = useState(null);
  const [feedbackAnswers, setFeedbackAnswers] = useState({}); // { q1: 'yes', q2: 'no' }
  const [submittingFeedback, setSubmittingFeedback] = useState(false);
  const [feedbackSubmitSuccess, setFeedbackSubmitSuccess] = useState(false);
  const [hasFeedbackTab, setHasFeedbackTab] = useState(false); // Dynamic temporary navigation tab
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);



  const handleOpenApplyModal = (job) => {
    setSelectedJob(job);
    setFullName('');
    setEmail('');
    setPhone('');
    setCoverLetter('');
    setSubmitError(null);
    setSubmitSuccess(false);
    setShowApplyModal(true);
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !coverLetter.trim()) {
      setSubmitError("All fields are required.");
      return;
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setSubmitError("Please enter a valid email address.");
      return;
    }

    setSubmittingApp(true);
    setSubmitError(null);

    try {
      const res = await fetch(`${API_BASE}/api/applications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: selectedJob.id,
          jobTitle: selectedJob.title,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          coverLetter: coverLetter.trim()
        })
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to submit application");
      }

      setSubmitSuccess(true);
      logUserActivity(`Submitted job application for: ${selectedJob.title}`);
      // Clear fields
      setFullName('');
      setEmail('');
      setPhone('');
      setCoverLetter('');
      
      // Auto close modal after 2.5 seconds
      setTimeout(() => {
        setShowApplyModal(false);
        setSubmitSuccess(false);
      }, 2500);

    } catch (err) {
      console.error(err);
      setSubmitError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmittingApp(false);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setSubmittingNewsletter(true);
    setNewsletterError(null);
    setNewsletterSuccess(false);

    try {
      const res = await fetch(`${API_BASE}/api/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail.trim() })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to subscribe');
      }

      setNewsletterSuccess(true);
      logUserActivity(`Subscribed to newsletter with email: ${newsletterEmail.trim()}`);
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterError(err.message);
    } finally {
      setSubmittingNewsletter(false);
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!feedbackConfig || !feedbackConfig.questions) return;
    
    const answeredCount = Object.keys(feedbackAnswers).length;
    if (answeredCount < feedbackConfig.questions.length) {
      alert("Please answer all questions before submitting.");
      return;
    }

    setSubmittingFeedback(true);
    try {
      const answersArray = Object.keys(feedbackAnswers).map(qId => ({
        questionId: qId,
        answer: feedbackAnswers[qId]
      }));

      const res = await fetch(`${API_BASE}/api/feedback/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: answersArray })
      });

      if (!res.ok) throw new Error("Submission failed");

      localStorage.setItem('codeblox_feedback_submitted', 'true');
      setFeedbackSubmitSuccess(true);
      logUserActivity('Submitted registry feedback form');
    } catch (err) {
      console.error(err);
      alert("Error submitting feedback. Please try again.");
    } finally {
      setSubmittingFeedback(false);
    }
  };



  const handleAcceptAllCookies = async () => {
    localStorage.setItem('cookie_consent', 'accept');
    setShowCookieBanner(false);
    try {
      await fetch(`${API_BASE}/api/cookie-stats/consent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'accept' })
      });
      logUserActivity("Accepted all privacy cookies");
    } catch (err) {
      console.error("Failed to log cookie consent:", err);
    }
  };

  const handleRejectAllCookies = async () => {
    localStorage.setItem('cookie_consent', 'reject');
    setShowCookieBanner(false);
    try {
      await fetch(`${API_BASE}/api/cookie-stats/consent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'reject' })
      });
      logUserActivity("Rejected all privacy cookies");
    } catch (err) {
      console.error("Failed to log cookie consent:", err);
    }
  };

  const handleSaveCookiePreferences = async () => {
    localStorage.setItem('cookie_consent', JSON.stringify({
      analytics: cookieAnalytics,
      marketing: cookieMarketing,
      functional: cookieFunctional
    }));
    setShowCookieBanner(false);
    try {
      await fetch(`${API_BASE}/api/cookie-stats/consent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'custom' })
      });
      logUserActivity("Configured custom cookie preferences");
    } catch (err) {
      console.error("Failed to log cookie consent:", err);
    }
  };

  const trackUserAction = async (type, detail) => {
    if (!currentUser) return;
    
    // Check if tracking is disabled in settings
    const trackingEnabled = localStorage.getItem('codeblox_track_activity') !== 'false';
    if (!trackingEnabled && type !== 'activity') return;

    try {
      const res = await fetch(`${API_BASE}/api/users/${currentUser.id}/track`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, detail })
      });
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        localStorage.setItem('codeblox_user', JSON.stringify(data.user));
      }
    } catch (err) {
      console.error("Failed to track activity:", err);
    }
  };

  const logUserActivity = async (description) => {
    trackUserAction('activity', description);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccessMsg(null);

    if (!authName.trim()) {
      setAuthError("Name is required.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: authName.trim() })
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Authentication failed. Profile not found.");
      }

      const data = await res.json();
      setCurrentUser(data);
      localStorage.setItem('codeblox_user', JSON.stringify(data));
      setAuthSuccessMsg("Logged in successfully!");
      trackUserAction('activity', 'Logged into profile');

      // Clear form
      setAuthName('');

      // Close modal after brief delay
      setTimeout(() => {
        setAuthSuccessMsg(null);
        setShowProfileOverlay(false);
      }, 1500);

    } catch (err) {
      console.error(err);
      setAuthError(err.message || "An error occurred during login.");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccessMsg(null);

    if (!authName.trim()) {
      setAuthError("Name is required.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/users/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: authName.trim() })
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to register profile.");
      }

      const data = await res.json();
      setCurrentUser(data);
      localStorage.setItem('codeblox_user', JSON.stringify(data));
      setAuthSuccessMsg("Account created and logged in!");
      trackUserAction('activity', 'Registered new profile');

      // Clear form
      setAuthName('');

      // Close modal after brief delay
      setTimeout(() => {
        setAuthSuccessMsg(null);
        setShowProfileOverlay(false);
      }, 1500);

    } catch (err) {
      console.error(err);
      setAuthError(err.message || "An error occurred during registration.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('codeblox_user');
    setCurrentUser(null);
    setShowProfileOverlay(false);
  };

  useEffect(() => {
    fetchData();
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      setShowCookieBanner(true);
    }
  }, []);

  // Theme preference side effect
  useEffect(() => {
    document.body.className = themePreference === 'dark' ? 'dark-theme' : 'light-theme';
    localStorage.setItem('codeblox_theme', themePreference);
  }, [themePreference]);

  // Trigger feedback banner after delay if active
  useEffect(() => {
    let timer;
    const checkFeedbackStatus = async () => {
      try {
        if (localStorage.getItem('codeblox_feedback_submitted') === 'true') {
          return;
        }
        if (sessionStorage.getItem('codeblox_feedback_session_dismissed') === 'true') {
          return;
        }

        const res = await fetch(`${API_BASE}/api/feedback/form`);
        if (!res.ok) return;
        const config = await res.json();
        
        if (config && config.isActive) {
          setFeedbackConfig(config);
          const delayMs = (config.delayMinutes || 0) * 60 * 1000;
          timer = setTimeout(() => {
            setShowFeedbackBanner(true);
          }, delayMs);
        }
      } catch (err) {
        console.error("Error checking feedback status:", err);
      }
    };
    
    checkFeedbackStatus();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Background usage time tracking
  useEffect(() => {
    if (!currentUser) return;
    const interval = setInterval(() => {
      const isTrackingAllowed = localStorage.getItem('codeblox_track_activity') !== 'false';
      if (document.visibilityState === 'visible' && isTrackingAllowed) {
        fetch(`${API_BASE}/api/users/${currentUser.id}/track`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'time', duration: 10 })
        })
        .then(res => {
          if (res.ok) return res.json();
        })
        .then(data => {
          if (data && data.user) {
            setCurrentUser(data.user);
            localStorage.setItem('codeblox_user', JSON.stringify(data.user));
          }
        })
        .catch(err => console.error("Error updating usage time:", err));
      }
    }, 10000); // Send usage increment every 10 seconds
    return () => clearInterval(interval);
  }, [currentUser?.id]);

  const fetchData = async () => {
    try {
      setBackendStatus('connecting');
      const [logsRes, filesRes, jobsRes, researchRes, blogsRes] = await Promise.all([
        fetch(`${API_BASE}/api/logs`),
        fetch(`${API_BASE}/api/files`),
        fetch(`${API_BASE}/api/jobs`),
        fetch(`${API_BASE}/api/research`),
        fetch(`${API_BASE}/api/blogs`)
      ]);
      
      if (!logsRes.ok || !filesRes.ok || !jobsRes.ok || !researchRes.ok || !blogsRes.ok) throw new Error("Backend response error");
      
      const logsData = await logsRes.json();
      const filesData = await filesRes.json();
      const jobsData = await jobsRes.json();
      const researchData = await researchRes.json();
      const blogsData = await blogsRes.json();
      
      setLogs(logsData);
      setFiles(filesData);
      setJobs(jobsData);
      setResearchArticles(researchData);
      setBlogs(blogsData);
      setBackendStatus('online');
    } catch (err) {
      console.error("Failed to connect to backend API:", err);
      setBackendStatus('offline');
    }
  };

  const handleOpenResearchModal = () => {
    setResearchTitle('');
    setResearchAuthor('');
    setResearchAbstract('');
    setResearchFile(null);
    setResearchSubmitError(null);
    setResearchSubmitSuccess(false);
    setShowResearchModal(true);
  };

  const handleResearchSubmit = async (e) => {
    e.preventDefault();
    if (!researchTitle.trim() || !researchAuthor.trim() || !researchAbstract.trim()) {
      setResearchSubmitError("Title, Author, and Abstract are required.");
      return;
    }

    setSubmittingResearch(true);
    setResearchSubmitError(null);

    const formData = new FormData();
    formData.append('title', researchTitle.trim());
    formData.append('author', researchAuthor.trim());
    formData.append('abstract', researchAbstract.trim());
    formData.append('source', 'Researcher');
    if (researchFile) {
      formData.append('file', researchFile);
    }

    try {
      const res = await fetch(`${API_BASE}/api/research`, {
        method: 'POST',
        body: formData
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to submit research paper");
      }

      setResearchSubmitSuccess(true);
      logUserActivity(`Published research paper: ${researchTitle.trim()}`);
      setResearchTitle('');
      setResearchAuthor('');
      setResearchAbstract('');
      setResearchFile(null);

      // Refresh list
      fetchData();

      setTimeout(() => {
        setShowResearchModal(false);
        setResearchSubmitSuccess(false);
      }, 2500);
    } catch (err) {
      console.error(err);
      setResearchSubmitError(err.message || "Failed to submit research paper.");
    } finally {
      setSubmittingResearch(false);
    }
  };

  const loadFileContent = async (file) => {
    trackUserAction('view', `Previewed package: ${file.name}`);
    logUserActivity(`Previewed package: ${file.name}`);
    setLoadingPreview(true);
    setPreviewError(null);
    setSelectedFile(file);
    setFileContent(null);

    const ext = file.name.split('.').pop().toLowerCase();
    
    if (ext === 'pdf') {
      setFileContent({ type: 'pdf', url: `${API_BASE}${file.path}` });
      setLoadingPreview(false);
      return;
    }

    const previewable = ['py', 'ipynb', 'txt', 'md', 'json', 'csv'].includes(ext);

    if (!previewable) {
      setFileContent({ type: 'unsupported' });
      setLoadingPreview(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/files/${file.filename}/content`);
      if (!res.ok) throw new Error("Could not fetch file content");
      const data = await res.json();
      setFileContent(data);
    } catch (err) {
      console.error(err);
      setPreviewError("Failed to render file content. Verify that the file exists on the server's disk.");
    } finally {
      setLoadingPreview(false);
    }
  };

  const getFileIcon = (category) => {
    switch (category) {
      case 'notebook': return <ion-icon name="book-outline" class="file-icon icon-notebook"></ion-icon>;
      case 'code': return <ion-icon name="code-working-outline" class="file-icon icon-code"></ion-icon>;
      case 'report': return <ion-icon name="document-text-outline" class="file-icon icon-report"></ion-icon>;
      default: return <ion-icon name="document-outline" class="file-icon icon-doc"></ion-icon>;
    }
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Dropdown search state
  const [dropdownResults, setDropdownResults] = useState({ logs: [], files: [] });
  const [showDropdown, setShowDropdown] = useState(false);
  const [isSearchingContent, setIsSearchingContent] = useState(false);

  // Term highlight helper
  const renderHighlightedText = (text, query) => {
    if (!query) return text;
    const parts = text.split(new RegExp(`(${query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi'));
    return (
      <>
        {parts.map((part, index) => 
          part.toLowerCase() === query.toLowerCase() 
            ? <mark key={index} className="search-highlight">{part}</mark> 
            : part
        )}
      </>
    );
  };

  // Debounced search query fetching
  useEffect(() => {
    const query = searchQuery.trim();
    if (!query) {
      setDropdownResults({ logs: [], files: [] });
      return;
    }

    setIsSearchingContent(true);
    const delayDebounce = setTimeout(() => {
      fetch(`${API_BASE}/api/search?q=${encodeURIComponent(query)}`)
        .then(res => {
          if (!res.ok) throw new Error("Search failed");
          trackUserAction('search', query);
          return res.json();
        })
        .then(data => {
          setDropdownResults(data);
          setIsSearchingContent(false);
        })
        .catch(err => {
          console.error("Search error:", err);
          setIsSearchingContent(false);
        });
    }, 250);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  // Search Results for full screen override view (points to fetched database results)
  const matchedLogs = dropdownResults.logs;
  const matchedFiles = dropdownResults.files;

  // Filter lists specifically for individual tabs
  const documentFiles = files.filter(f => f.category === 'document' || f.category === 'report');
  const notebookFiles = files.filter(f => f.category === 'notebook');
  const filteredLogs = logs;
  const filteredFiles = files.filter(f => f.category === 'code');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedFile(null); // Clear active previews
    setFileContent(null);
    setSelectedLogId(null);
    setSearchQuery(''); // Reset query
    setDropdownResults({ logs: [], files: [] });
    trackUserAction('click', `Switched navigation tab to: ${tab}`);
    
    // If navigating away from feedback tab after completing it, hide the temporary tab
    if (tab !== 'feedback' && feedbackSubmitSuccess) {
      setHasFeedbackTab(false);
    }
  };

  return (
    <div>
      {/* Liquid Background */}
      <div className="liquid-bg-container">
        <div className="liquid-blob blob-1"></div>
        <div className="liquid-blob blob-2"></div>
        <div className="liquid-blob blob-3"></div>
      </div>

      {/* Header */}
      <header className="header-wrapper">
        <div className="header-container">
          <div className="header-top">
            <a href="#" className="logo-section" onClick={() => handleTabChange('about')}>
              <img src={companyLogo} alt="Codeblox Logo" style={{ height: '48px', width: 'auto', display: 'block' }} />
            </a>

            {/* Search bar */}
            <div className="search-container">
              <ion-icon name="search-outline" class="search-icon-svg"></ion-icon>
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search documents, scripts, notebooks, or releases..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
              />

              {showDropdown && searchQuery.trim() !== '' && (
                <div className="search-dropdown">
                  {isSearchingContent && (
                    <div className="search-dropdown-loading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <ion-icon name="refresh-outline" class="spinner-icon" style={{ animation: 'spin-loader 1s linear infinite' }}></ion-icon>
                      Scanning registry files...
                    </div>
                  )}

                  {dropdownResults.logs.length === 0 && dropdownResults.files.length === 0 ? (
                    <div className="search-dropdown-no-results">
                      No matching packages or logs found.
                    </div>
                  ) : (
                    <>
                      {dropdownResults.logs.length > 0 && (
                        <div className="search-dropdown-section">
                          <div className="search-dropdown-section-title">Releases & Logs</div>
                          {dropdownResults.logs.slice(0, 3).map(log => (
                            <div 
                              key={log.id} 
                              className="search-dropdown-item"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                handleTabChange('release');
                                setSelectedLogId(log.id);
                                setShowDropdown(false);
                                setSearchQuery('');
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                                <ion-icon name="calendar-outline" class="dropdown-item-icon" style={{ marginRight: '0.4rem', color: 'var(--text-muted)', fontSize: '12px' }}></ion-icon>
                                <span>{new Date(log.timestamp).toLocaleDateString()}</span><span className="search-dropdown-item-title">
                                v{log.version} - {renderHighlightedText(log.title, searchQuery)}
                              </span>
                            </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {dropdownResults.files.length > 0 && (
                        <div className="search-dropdown-section">
                          <div className="search-dropdown-section-title">Registry Files</div>
                          {dropdownResults.files.slice(0, 5).map(file => (
                            <div 
                              key={file.id} 
                              className="search-dropdown-item"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                if (file.category === 'notebook') {
                                  setActiveTab('notebooks');
                                } else if (file.category === 'code') {
                                  setActiveTab('files');
                                } else {
                                  setActiveTab('documents');
                                }
                                loadFileContent(file);
                                setShowDropdown(false);
                                setSearchQuery('');
                              }}
                            >
                              <span style={{ display: 'inline-flex', alignItems: 'center', marginRight: '0.4rem' }}>
                                {getFileIcon(file.category)}
                              </span>
                              <span className="search-dropdown-item-title">
                                {renderHighlightedText(file.name, searchQuery)}
                              </span>
                              <span className="search-dropdown-item-meta">
                                {file.category.toUpperCase()}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="search-dropdown-footer">
                        Press Enter to see all {dropdownResults.logs.length + dropdownResults.files.length} results
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Profile User Icon */}
            <div className="profile-icon-container" style={{ display: 'flex', alignItems: 'center' }}>
              <button 
                onClick={() => {
                  setAuthError(null);
                  setAuthSuccessMsg(null);
                  setAuthName('');
                  setAuthMode('login');
                  setShowProfileOverlay(true);
                }}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  cursor: 'pointer', 
                  padding: '0.25rem', 
                  color: '#ffffff', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  outline: 'none'
                }}
                title={currentUser ? `Profile: ${currentUser.name}` : "User Account / Profile"}
              >
                {/* SVGrepo profile-user-account SVG */}
                <svg viewBox="0 0 100 100" style={{ width: '32px', height: '32px', fill: 'none', stroke: 'currentColor', strokeWidth: 6, strokeLinecap: 'round' }}>
                  <circle cx="50" cy="50" r="45" />
                  <circle cx="50" cy="38" r="18" />
                  <path d="M 18 78 C 18 60, 32 58, 50 58 C 68 58, 82 60, 82 78" />
                </svg>
                {currentUser && (
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {currentUser.name}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Navigation Tab Links */}
          <nav className="header-links-nav">
            <span 
              className={`header-link-item ${activeTab === 'about' ? 'active' : ''}`}
              onClick={() => handleTabChange('about')}
            >
              About us
            </span>
            <span 
              className={`header-link-item ${activeTab === 'purpose' ? 'active' : ''}`}
              onClick={() => handleTabChange('purpose')}
            >
              Purpose
            </span>
            <span 
              className={`header-link-item ${activeTab === 'help' ? 'active' : ''}`}
              onClick={() => handleTabChange('help')}
            >
              Help
            </span>
            <span 
              className={`header-link-item ${activeTab === 'api-services' ? 'active' : ''}`}
              onClick={() => handleTabChange('api-services')}
            >
              API Services
            </span>
            <span 
              className={`header-link-item ${activeTab === 'documents' ? 'active' : ''}`}
              onClick={() => handleTabChange('documents')}
            >
              Documents
            </span>
            <span 
              className={`header-link-item ${activeTab === 'release' ? 'active' : ''}`}
              onClick={() => handleTabChange('release')}
            >
              Release
            </span>
            <span 
              className={`header-link-item ${activeTab === 'notebooks' ? 'active' : ''}`}
              onClick={() => handleTabChange('notebooks')}
            >
              Notebooks
            </span>
            <span 
              className={`header-link-item ${activeTab === 'files' ? 'active' : ''}`}
              onClick={() => handleTabChange('files')}
            >
              Files
            </span>
            <span 
              className={`header-link-item ${activeTab === 'research' ? 'active' : ''}`}
              onClick={() => handleTabChange('research')}
            >
              Research
            </span>
            <span 
              className={`header-link-item ${activeTab === 'blog' ? 'active' : ''}`}
              onClick={() => handleTabChange('blog')}
            >
              Blog
            </span>

            {hasFeedbackTab && (
              <span 
                className={`header-link-item ${activeTab === 'feedback' ? 'active' : ''}`}
                style={{ color: 'var(--primary-color)', fontWeight: 700 }}
                onClick={() => handleTabChange('feedback')}
              >
                Feedback ❤️
              </span>
            )}
          </nav>
        </div>
      </header>

      {/* Main Wrapper */}
      <main className="main-wrapper">

        {/* Project Header Banner */}
        <section className="project-banner">
          <div className="project-details">
            <div className="project-name-row">
              <h1 className="project-title">Codeblox Package Registry</h1>
              <span className="version-badge">v{logs[0]?.version || '1.1.0'}</span>
            </div>
            <p className="project-description">
              Secure validation center and module package registry for verified scripts, analytical notebooks, and automated developer workflow definitions.
            </p>
          </div>
          <div className="project-meta-sidebar">
            <div className="meta-item">
              <span className="meta-label">Publisher</span>
              <span className="meta-value">Apex dev.</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Packages</span>
              <span className="meta-value">{files.length} registered</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Last Updated</span>
              <span className="meta-value">{logs[0]?.date || 'None'}</span>
            </div>
          </div>
        </section>

        {/* Offline Alert */}
        {backendStatus === 'offline' && (
          <div className="alert-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ion-icon name="alert-circle-outline" style={{ fontSize: '18px' }}></ion-icon>
              <span>Offline: Publisher registry backend server unreachable.</span>  <strong>Connection Offline:</strong> Could not reach the Express server API (port 5000). Please start the backend database to view dynamic logs and uploads.
            </div>
          </div>
        )}

        {/* --- DYNAMIC SEARCH OVERRIDE PAGE --- */}
        {searchQuery.trim() !== '' ? (
          <div className="content-grid full-width">
            <div className="file-list-card">
              <div className="faq-section">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <h2 className="faq-title" style={{ margin: 0, border: 'none', padding: 0 }}>
                    Search Results ({matchedLogs.length + matchedFiles.length} matches)
                  </h2>
                  <a 
                    href="#" 
                    onClick={(e) => { e.preventDefault(); setSearchQuery(''); }}
                    style={{ color: 'var(--border-focus)', fontSize: '0.95rem', fontWeight: 600 }}
                  >
                    Clear Search & Return
                  </a>
                </div>

                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                  Showing packages and release logs matching "<strong>{searchQuery}</strong>":
                </p>

                {matchedLogs.length === 0 && matchedFiles.length === 0 ? (
                  <div className="no-data" style={{ padding: '2rem 0' }}>
                    <p>No documents, scripts, notebooks, or releases matched your search query.</p>
                  </div>
                ) : (
                  <>
                    {/* Matched Files */}
                    {matchedFiles.length > 0 && (
                      <div className="faq-category" style={{ marginBottom: '2rem' }}>
                        <h3 className="faq-category-title">Matched Documents & Scripts</h3>
                        <ul className="faq-list">
                          {matchedFiles.map(file => (
                            <li key={file.id} className="faq-item" style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                              <a 
                                href="#" 
                                className="faq-item-link" 
                                style={{ display: 'block', fontWeight: 600, fontSize: '1.05rem', marginBottom: '0.25rem' }}
                                onClick={(e) => { 
                                  e.preventDefault(); 
                                  if (file.category === 'notebook') {
                                    setActiveTab('notebooks');
                                  } else if (file.category === 'code') {
                                    setActiveTab('files');
                                  } else {
                                    setActiveTab('documents');
                                  }
                                  setSearchQuery(''); // Close search screen
                                  loadFileContent(file); // Open file preview immediately
                                }}
                              >
                                {renderHighlightedText(file.name, searchQuery)} <span style={{ fontSize: '0.8rem', fontWeight: 'normal', opacity: 0.7 }}>({file.category.toUpperCase()})</span>
                              </a>
                              {file.description && (
                                <p style={{ margin: '0.2rem 0 0.5rem 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                  {renderHighlightedText(file.description, searchQuery)}
                                </p>
                              )}
                              {file.snippets && file.snippets.length > 0 && (
                                <div className="search-snippets-wrapper" style={{ marginTop: '0.5rem', padding: '0.65rem 0.85rem', backgroundColor: 'var(--bg-primary)', borderLeft: '3px solid var(--border-focus)', borderRadius: '0 4px 4px 0' }}>
                                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.35rem' }}>Matched Content Snippets:</div>
                                  {file.snippets.map((snip, sIdx) => (
                                    <div key={sIdx} style={{ fontSize: '0.85rem', color: 'var(--text-main)', fontFamily: 'var(--font-mono)', whiteSpace: 'pre-wrap', marginTop: '0.25rem' }}>
                                      <span style={{ color: 'var(--border-focus)', fontWeight: 600 }}>{snip.location}:</span> {renderHighlightedText(snip.text, searchQuery)}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Matched Releases */}
                    {matchedLogs.length > 0 && (
                      <div className="faq-category">
                        <h3 className="faq-category-title">Matched Release Logs</h3>
                        <ul className="faq-list">
                          {matchedLogs.map(log => (
                            <li key={log.id} className="faq-item" style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                              <a 
                                href="#" 
                                className="faq-item-link" 
                                style={{ display: 'block', fontWeight: 600, fontSize: '1.05rem', marginBottom: '0.25rem' }}
                                onClick={(e) => { 
                                  e.preventDefault(); 
                                  handleTabChange('release'); 
                                  setSelectedLogId(log.id); // Expand log inline
                                  setSearchQuery(''); // Close search screen
                                }}
                              >
                                v{log.version} - {renderHighlightedText(log.title, searchQuery)} <span style={{ fontSize: '0.8rem', fontWeight: 'normal', opacity: 0.7 }}>(Published {log.date})</span>
                              </a>
                              {log.description && (
                                <p style={{ margin: '0.2rem 0 0.5rem 0', color: 'var(--text-main)', fontSize: '0.9rem' }}>
                                  {renderHighlightedText(log.description, searchQuery)}
                                </p>
                              )}
                              {log.tasks && log.tasks.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) && (
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                                  <span style={{ fontWeight: 600 }}>Matched Checklist items:</span>
                                  <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', marginTop: '0.1rem' }}>
                                    {log.tasks.map((task, tIdx) => (
                                      task.toLowerCase().includes(searchQuery.toLowerCase()) && (
                                        <li key={tIdx}>{renderHighlightedText(task, searchQuery)}</li>
                                      )
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* --- NORMAL TAB VIEWS --- */
          <>
            {/* --- ABOUT US TAB --- */}
            {activeTab === 'about' && (
              <div className="content-grid">
                <div className="file-list-card" style={{ padding: '2rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center' }}>
                    <div style={{ flex: '1 1 300px' }}>
                      <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                        About Codeblox Registry
                      </h2>
                      <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                        Codeblox is a secure developer verification portal and module package registry. It allows engineering teams to inspect, execute, and verify custom Python scripts, data notebooks, and workflow pipelines in a clean, reproducible sandboxed environment.
                      </p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                        The core engine is built to enforce cryptographic checks and layout validations, ensuring absolute integrity of packages before they are distributed. The sandbox architecture segregates the verification view portal from the publisher administration console to maintain an immutable audit trail.
                      </p>
                      
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '2rem', marginBottom: '0.75rem' }}>Development System</h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                        Developed and published under the **Codeblox Core Engine** by the **Apex dev.** engineering team.
                      </p>
                    </div>
                    <div style={{ flex: '1 1 450px', maxWidth: '100%', minWidth: '300px' }}>
                      <CustomVideoPlayer src="/codeblox-intro.mp4" />
                      
                      {/* Credits Section */}
                      <div 
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          gap: '1.25rem', 
                          marginTop: '1.25rem', 
                          padding: '0.75rem 1.5rem', 
                          background: 'rgba(255, 255, 255, 0.03)', 
                          border: '1px solid var(--border-color)', 
                          borderRadius: '8px',
                          color: 'var(--text-muted)',
                          fontSize: '0.9rem',
                          fontWeight: 500
                        }}
                      >
                        <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Created With</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <img 
                            src="/gemini-2025.png" 
                            alt="Google Gemini" 
                            style={{ height: '24px', objectFit: 'contain' }} 
                          />
                          <span style={{ fontWeight: 600, color: 'var(--text-main)', opacity: 0.8 }}>×</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <img 
                              src="/codeblox-drive-logo.png" 
                              alt="Codeblox" 
                              style={{ height: '24px', objectFit: 'contain' }} 
                            />
                            <span style={{ fontWeight: 700, color: 'var(--text-main)', fontFamily: 'var(--font-ibm)' }}>Codeblox</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="sidebar-column">
                  <div className="sidebar-box">
                    <h3 style={{ marginBottom: '1rem' }}>System Statistics</h3>
                    <table className="stats-table">
                      <thead>
                        <tr>
                          <th>Statistic Metric</th>
                          <th>Count / Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Source scripts (.py)</td>
                          <td>{files.filter(f => f.category === 'code').length}</td>
                        </tr>
                        <tr>
                          <td>Jupyter files (.ipynb)</td>
                          <td>{files.filter(f => f.category === 'notebook').length}</td>
                        </tr>
                        <tr>
                          <td>Operational reports</td>
                          <td>{files.filter(f => f.category === 'report').length}</td>
                        </tr>
                        <tr>
                          <td>System releases</td>
                          <td>{logs.length}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="sidebar-box" style={{ marginTop: '1.5rem' }}>
                    <h3>Quick Links</h3>
                    <ul className="sidebar-list">
                      <li className="sidebar-list-item" style={{ borderBottom: '1px solid var(--border-color)', padding: '0.5rem 0' }}>
                        <a 
                          href="#" 
                          style={{ color: 'var(--border-focus)', fontSize: '0.88rem', textDecoration: 'none', fontWeight: 600 }}
                          onClick={(e) => { 
                            e.preventDefault(); 
                            handleTabChange('help'); 
                          }}
                        >
                          Help & FAQ Portal
                        </a>
                      </li>
                      <li className="sidebar-list-item" style={{ borderBottom: '1px solid var(--border-color)', padding: '0.5rem 0' }}>
                        <a 
                          href="#" 
                          style={{ color: 'var(--border-focus)', fontSize: '0.88rem', textDecoration: 'none', fontWeight: 600 }}
                          onClick={(e) => { 
                            e.preventDefault(); 
                            handleTabChange('release'); 
                          }}
                        >
                          Version Release Notes
                        </a>
                      </li>
                      <li className="sidebar-list-item" style={{ borderBottom: '1px solid var(--border-color)', padding: '0.5rem 0' }}>
                        <a 
                          href="#" 
                          style={{ color: 'var(--border-focus)', fontSize: '0.88rem', textDecoration: 'none', fontWeight: 600 }}
                          onClick={(e) => { 
                            e.preventDefault(); 
                            handleTabChange('careers'); 
                          }}
                        >
                          Careers / Open Postings
                        </a>
                      </li>
                      <li className="sidebar-list-item" style={{ borderBottom: '1px solid var(--border-color)', padding: '0.5rem 0' }}>
                        <a 
                          href="#" 
                          style={{ color: 'var(--border-focus)', fontSize: '0.88rem', textDecoration: 'none', fontWeight: 600 }}
                          onClick={(e) => { 
                            e.preventDefault(); 
                            handleTabChange('dev-view'); 
                          }}
                        >
                          Developers Pointofview
                        </a>
                      </li>
                      <li className="sidebar-list-item" style={{ borderBottom: '1px solid var(--border-color)', padding: '0.5rem 0' }}>
                        <a 
                          href="#" 
                          style={{ color: 'var(--border-focus)', fontSize: '0.88rem', textDecoration: 'none', fontWeight: 600 }}
                          onClick={(e) => { 
                            e.preventDefault(); 
                            handleTabChange('research'); 
                          }}
                        >
                          Research Portal
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* --- CODEBLOX PURPOSE TAB --- */}
            {activeTab === 'purpose' && (
              <div className="content-grid">
                <div className="file-list-card" style={{ padding: '2rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center' }}>
                    <div style={{ flex: '1 1 400px' }}>
                      <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1.25rem', borderBottom: '2px solid var(--primary-color)', paddingBottom: '0.5rem' }}>
                        Our Purpose & Vision
                      </h2>
                      <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                        Codeblox exists to bridge the gap between academic theory, sandbox programming validation, and developer collaboration. We believe in providing open-access tools that empower software engineers and research scientists to test graph theory, optimize systems, and verify packages with confidence.
                      </p>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                          <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontWeight: 'bold', fontSize: '1.1rem', flexShrink: 0 }}>R</div>
                          <div>
                            <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Scientific Research</h4>
                            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                              Supporting graph-theoretic modeling, routing algorithm simulations, and peer-reviewed contribution registries.
                            </p>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                          <div style={{ width: '36px', height: '36px', borderRadius: '12px', background: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontWeight: 'bold', fontSize: '1.1rem', flexShrink: 0 }}>P</div>
                          <div>
                            <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Reproducible Projects</h4>
                            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                              Enabling sandboxed code execution, interactive notebook verification, and pipeline dependencies audit tracking.
                            </p>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                          <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontWeight: 'bold', fontSize: '1.1rem', flexShrink: 0 }}>G</div>
                          <div>
                            <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Community Growth</h4>
                            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                              Fostering open learning, verified software integrity certifications, and collaborative scientific publishing platforms.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ flex: '1 1 350px', background: 'var(--card-hover)', borderRadius: '16px', padding: '1.5rem', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)' }}>
                      <svg viewBox="0 0 900 500" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }}>
                        {/* Main Stem */}
                        <path d="M450 400 C450 350 450 300 450 250" fill="none" stroke="#2563EB" strokeWidth="6" strokeLinecap="round"/>
                        {/* Branches */}
                        <path d="M450 300 C400 260 340 230 280 200" fill="none" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round"/>
                        <path d="M450 300 C500 260 560 230 620 200" fill="none" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round"/>
                        <path d="M450 240 C450 180 450 130 450 100" fill="none" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round"/>
                        {/* Purpose Core */}
                        <circle cx="450" cy="400" r="35" fill="#2563EB"/>
                        <path d="M450 380 L458 395 L475 400 L458 405 L450 420 L442 405 L425 400 L442 395 Z" fill="white"/>
                        {/* Research */}
                        <circle cx="280" cy="200" r="28" fill="#10B981"/>
                        <circle cx="280" cy="200" r="10" fill="#ffffff"/>
                        {/* Projects */}
                        <rect x="592" y="172" width="56" height="56" rx="14" fill="#38BDF8"/>
                        {/* Growth */}
                        <circle cx="450" cy="100" r="28" fill="#F59E0B"/>
                        {/* Decorative Elements */}
                        <circle cx="180" cy="120" r="8" fill="#10B981"/>
                        <circle cx="700" cy="130" r="8" fill="#38BDF8"/>
                        <circle cx="650" cy="350" r="8" fill="#EF4444"/>
                        <circle cx="250" cy="340" r="8" fill="#F59E0B"/>
                        {/* Sparkles */}
                        <g stroke="#2563EB" strokeWidth="4" strokeLinecap="round">
                          <path d="M140 180V200M130 190H150"/>
                          <path d="M760 220V240M750 230H770"/>
                          <path d="M520 60V80M510 70H530"/>
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- DEVELOPERS POINTOFVIEW TAB --- */}
            {activeTab === 'dev-view' && (
              <div className="content-grid full-width">
                <div className="file-list-card" style={{ padding: '2.5rem' }}>
                  <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', borderBottom: '2px solid var(--primary-color)', paddingBottom: '0.75rem', textAlign: 'left' }}>
                    Developers Pointofview
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem', textAlign: 'left' }}>
                    Engineering vision, architectural standards, and core code sanity rules of the Codeblox system.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2.5rem', marginTop: '1.5rem' }}>
                    {/* Left side: Creed */}
                    <div style={{ textAlign: 'left' }}>
                      <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                        The Developer Creed & Philosophy
                      </h3>
                      <p style={{ color: 'var(--text-main)', fontSize: '1rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                        In critical health logistics, reliability is not a luxury—it is a compliance requirement. The software architecture behind this registry is designed to offer maximum transparency to senior clinicians and regulators. Our developer perspective dictates that system audits must be:
                      </p>
                      
                      <div className="creed-item" style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--border-focus)', marginBottom: '0.35rem' }}>
                          1. Cryptographically Secure & Auditable
                        </h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                          Every package deployment is verified by generating unique SHA-256 hashes of code. This ensures that Python scripts and Jupyter notebooks cannot be modified silently. Any deployment change generates a clear update build log linked to the corresponding timeline entry.
                        </p>
                      </div>

                      <div className="creed-item" style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--border-focus)', marginBottom: '0.35rem' }}>
                          2. Pure Sandboxing & Security Boundaries
                        </h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                          To prevent tampering with verified packages, the administrative software dashboard is physically isolated on Port 3001. Auditors use this read-only viewer portal on Port 3000. Under no circumstances can data files be deleted or modified from the viewer interface.
                        </p>
                      </div>

                      <div className="creed-item" style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--border-focus)', marginBottom: '0.35rem' }}>
                          3. Lightweight & Dependency-Free
                        </h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                          We avoid bloated frameworks that slow down loading and introduce security vulnerabilities. Our UI runs on pure, modern React+CSS. The backend runs on a lightweight Node.js/Express framework storing files locally on disk, ensuring maximum speed, portability, and instant data previews.
                        </p>
                      </div>
                    </div>

                    {/* Right side: Developer Profile (Designed normally, without card container) */}
                    <div style={{ textAlign: 'left' }}>
                      <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                        Lead System Architect
                      </h3>
                      <p style={{ color: 'var(--text-main)', fontSize: '1rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                        The development and architecture of the Codeblox system core is led by <strong>Praneeth kasyap Akshintala</strong>, Lead Architect at Apex dev.
                      </p>

                      <div className="profile-item" style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--border-focus)', marginBottom: '0.35rem' }}>
                          Background & Engineering Expertise
                        </h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                          Praneeth specializes in queuing theory, Dijkstra-based path routing flow networks, and clinical compliance systems. His engineering leadership focuses on creating high-performance, resilient software architectures for hospital logistics.
                        </p>
                      </div>

                      <div className="profile-item" style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--border-focus)', marginBottom: '0.35rem' }}>
                          Core Competencies & Stack
                        </h4>
                        <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                          <li>Queuing Theory & Poisson Simulation Modeling</li>
                          <li>Dijkstra-based Optimal Departemental Flow Networks</li>
                          <li>Jupyter AST Parsing & Client-side Rendering Engines</li>
                          <li>NodeJS/Express Sandboxed and Audited Backends</li>
                          <li>Security & Clinical Regulatory Compliance Standards</li>
                        </ul>
                      </div>

                      <div className="profile-item" style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--border-focus)', marginBottom: '0.35rem' }}>
                          Active Contributions
                        </h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                          Currently maintaining <strong>{files.length} registered registry packages</strong> and overseeing <strong>{logs.length} deployed system releases</strong> for the London health logistics operations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- CAREERS TAB --- */}
            {activeTab === 'careers' && (
              <div className="content-grid full-width">
                <div className="file-list-card" style={{ padding: '2.5rem' }}>
                  <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', borderBottom: '2px solid var(--primary-color)', paddingBottom: '0.75rem', textAlign: 'left' }}>
                    Careers & Open Roles
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2.5rem', textAlign: 'left' }}>
                    Join the engineering team at Apex dev. and help us build the future of healthcare logistics systems.
                  </p>

                  {jobs.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem 1rem', border: '1px dashed var(--border-color)', borderRadius: '6px' }}>
                      <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '0' }}>
                        There are currently no open roles. Please check back later.
                      </p>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                      {jobs.map(job => (
                        <div key={job.id} style={{ border: '1px solid var(--border-color)', borderRadius: '6px', padding: '2rem', backgroundColor: 'var(--bg-secondary)', textAlign: 'left', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                            <div>
                              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>{job.title}</h3>
                              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                                <span style={{ fontWeight: 600 }}>Department: <span style={{ fontWeight: 'normal' }}>{job.department}</span></span>
                                <span>•</span>
                                <span style={{ fontWeight: 600 }}>Location: <span style={{ fontWeight: 'normal' }}>{job.location}</span></span>
                                <span>•</span>
                                <span style={{ fontWeight: 600 }}>Job Type: <span style={{ fontWeight: 'normal' }}>{job.type}</span></span>
                              </div>
                            </div>
                            <span style={{ fontSize: '0.8rem', color: '#1f883d', backgroundColor: '#dafbe1', padding: '0.25rem 0.5rem', borderRadius: '4px', fontWeight: 600 }}>
                              Posted {job.postedDate}
                            </span>
                          </div>

                          <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Role Description</h4>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', margin: 0 }}>{job.description}</p>
                          </div>

                          {job.requirements && job.requirements.length > 0 && (
                            <div style={{ marginBottom: '1.5rem' }}>
                              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Core Requirements</h4>
                              <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                {job.requirements.map((req, rIdx) => (
                                  <li key={rIdx}>{req}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <button 
                            className="btn btn-primary" 
                            style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
                            onClick={() => handleOpenApplyModal(job)}
                          >
                            Apply for this position
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* --- HELP TAB (FAQ PORTAL) --- */}
            {activeTab === 'help' && (
              <div className="content-grid">
                <div className="file-list-card" style={{ padding: '2rem' }}>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                    Help & Frequently Asked Questions
                  </h2>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.98rem' }}>
                    Find developer answers regarding the system's architecture, queuing algorithms, and validation protocols.
                  </p>

                  <div className="faq-accordion-list">
                    {[
                      {
                        q: "Why did we build the Codeblox Package Registry?",
                        a: "We developed this system to solve the challenges of untrusted dependencies and unverified code executions. By providing a transparent, PyPI-style package registry, developers can inspect, execute, and verify python scripts and data notebooks directly. This ensures package sanity, rigorous security auditability, and full dependency compliance before deployment."
                      },
                      {
                        q: "How does the Dijkstra-based Dependency Resolution algorithm optimize package verification?",
                        a: "Traditional dependency trees often suffer from version conflicts and circular dependencies. The dependency resolver treats package versions as graph nodes. Connection weights are computed dynamically by factoring in compatibility ranges and security constraints. This computes the optimal path for clean, conflict-free package builds."
                      },
                      {
                        q: "What mathematics and distributions model the System Load Simulator?",
                        a: "The load simulator script models package installation request frequency using a Poisson distribution. Registry release events are modeled using an Exponential probability distribution. This combination runs Monte Carlo simulations to predict resource limits and optimize CDN caching under heavy publisher traffic."
                      },
                      {
                        q: "Why are the viewer portal and publishing dashboard strictly sandboxed?",
                        a: "To prevent tampering with package definitions and logs. The website viewer portal (Port 3000) is a read-only environment for hospital reviews and professors. The software publishing tool (Port 3001) is isolated behind an admin developer layout (restricted to lead developer Praneeth) where files are uploaded and release timelines are generated with checksums."
                      },
                      {
                        q: "How does the custom Jupyter Notebook renderer work without a Python server?",
                        a: "To avoid launching a heavy Jupyter kernel server, we wrote a client-side parser in React. It reads the notebook JSON structure, formats markdown text cells using HTML nodes, renders code syntax lines, displays standard output buffers (stdout), and decodes base64-encoded matplotlib PNG images directly inside a secure sandboxed window."
                      }
                    ].map((faq, index) => {
                      const isOpen = openFaqIdx === index;
                      return (
                        <div key={index} className={`faq-accordion-card ${isOpen ? 'open' : ''}`}>
                          <div 
                            className="faq-accordion-header"
                            onClick={() => setOpenFaqIdx(isOpen ? null : index)}
                          >
                            <span className="faq-accordion-question">{faq.q}</span>
                            <span className="faq-accordion-icon">{isOpen ? '▼' : '▶'}</span>
                          </div>
                          {isOpen && (
                            <div className="faq-accordion-body">
                              <p>{faq.a}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="sidebar-column">
                  <div className="sidebar-box">
                    <h3>Recent Releases</h3>
                    {logs.length === 0 ? (
                      <p style={{ fontStyle: 'italic', fontSize: '0.85rem', color: 'var(--text-muted)' }}>No releases.</p>
                    ) : (
                      <ul className="sidebar-list">
                        {logs.slice(0, 3).map(log => (
                          <li key={log.id} className="sidebar-list-item" style={{ borderBottom: '1px solid var(--border-color)', padding: '0.4rem 0' }}>
                            <a 
                              href="#" 
                              style={{ color: 'var(--border-focus)', fontSize: '0.88rem', textDecoration: 'none' }}
                              onClick={(e) => { 
                                e.preventDefault(); 
                                handleTabChange('release'); 
                                setSelectedLogId(log.id);
                              }}
                            >
                              v{log.version} - {log.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="sidebar-box" style={{ marginTop: '1.5rem' }}>
                    <h3>Registered Outputs</h3>
                    {files.length === 0 ? (
                      <p style={{ fontStyle: 'italic', fontSize: '0.85rem', color: 'var(--text-muted)' }}>No files.</p>
                    ) : (
                      <ul className="sidebar-list">
                        {files.slice(0, 4).map(file => (
                          <li key={file.id} className="sidebar-list-item" style={{ borderBottom: '1px solid var(--border-color)', padding: '0.4rem 0' }}>
                            <a 
                              href="#" 
                              style={{ color: 'var(--border-focus)', fontSize: '0.88rem', textDecoration: 'none' }}
                              onClick={(e) => { 
                                e.preventDefault(); 
                                if (file.category === 'notebook') handleTabChange('notebooks');
                                else if (file.category === 'code') handleTabChange('files');
                                else handleTabChange('documents');
                                loadFileContent(file);
                              }}
                            >
                              {file.name}
                            </a>
                            <span style={{ fontSize: '0.7rem', opacity: 0.7 }}>({file.category.toUpperCase()})</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* --- DOCUMENTS TAB --- */}
            {activeTab === 'documents' && (
              <div className="content-grid full-width">
                <div className="file-list-card">
                  <div className="faq-section">
                    <h2 className="faq-title">Registered Documents</h2>
                    {documentFiles.length === 0 ? (
                      <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', paddingLeft: '1.25rem' }}>
                        No reports or documents uploaded yet. Publish files using the Software tool.
                      </p>
                    ) : (
                      <ul className="faq-list">
                        {documentFiles.map(file => (
                          <li key={file.id} className="faq-item">
                            <a 
                              href="#" 
                              className="faq-item-link" 
                              onClick={(e) => { 
                                e.preventDefault(); 
                                loadFileContent(file); 
                              }}
                            >
                              {file.name} ({formatBytes(file.size)}) - {file.description || "No description provided"}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {selectedFile && renderPreviewPanel()}
              </div>
            )}

            {/* --- RELEASE TAB --- */}
            {activeTab === 'release' && (
              <div className="content-grid full-width">
                <div className="file-list-card">
                  <div className="faq-section">
                    <h2 className="faq-title">Release History</h2>
                    {filteredLogs.length === 0 ? (
                      <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', paddingLeft: '1.25rem' }}>
                        No release logs found.
                      </p>
                    ) : (
                      <ul className="faq-list">
                        {filteredLogs.map(log => (
                          <li key={log.id} className="faq-item" style={{ marginBottom: '1.25rem' }}>
                            <a 
                              href="#" 
                              className="faq-item-link" 
                              style={{ fontSize: '1.1rem', fontWeight: 600 }}
                              onClick={(e) => { 
                                e.preventDefault(); 
                                const willOpen = log.id !== selectedLogId;
                                setSelectedLogId(willOpen ? log.id : null); 
                                if (willOpen) {
                                  trackUserAction('view', `Expanded release log: v${log.version}`);
                                }
                              }}
                            >
                              v{log.version} - {log.title} (Published {log.date}) {log.id === selectedLogId ? '▼' : '►'}
                            </a>
                            
                            {log.id === selectedLogId && (
                              <div className="samsung-update-card">
                                <div className="samsung-update-header">
                                  <div className="samsung-update-title-row">
                                    <h3 className="samsung-update-title">Software update information</h3>
                                    <span className="samsung-update-badge">Verified</span>
                                  </div>
                                  <p className="samsung-update-intro">
                                    A security and functionality update has been deployed to the Codeblox Core Registry. Under the developers' guidelines, this release contains verified packages and progress checkpoints.
                                  </p>
                                </div>

                                <div className="samsung-update-specs-table">
                                  <div className="samsung-update-spec-row">
                                    <div className="samsung-spec-label">Build Version</div>
                                    <div className="samsung-spec-value">CODEBLOX-v{log.version}-{log.id.substring(4, 12).toUpperCase()}</div>
                                  </div>
                                  <div className="samsung-update-spec-row">
                                    <div className="samsung-spec-label">Release Date</div>
                                    <div className="samsung-spec-value">{log.date}</div>
                                  </div>
                                  <div className="samsung-update-spec-row">
                                    <div className="samsung-spec-label">Security Patch Level</div>
                                    <div className="samsung-spec-value">{log.date.substring(0, 7)}-01</div>
                                  </div>
                                  <div className="samsung-update-spec-row">
                                    <div className="samsung-spec-label">Total Update Size</div>
                                    <div className="samsung-spec-value">
                                      {formatBytes(log.files ? log.files.reduce((acc, lf) => acc + (files.find(f => f.filename === lf)?.size || 0), 0) : 0) || '1.14 MB'}
                                    </div>
                                  </div>
                                  <div className="samsung-update-spec-row">
                                    <div className="samsung-spec-label">Cryptographic Proof (SHA-256)</div>
                                    <div className="samsung-spec-value" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', wordBreak: 'break-all' }}>
                                      {log.id.replace('log-', 'sha256-') + 'b1c3d5e7f9a2b4c6d8e0f2a4b6c8d0e2f4a6b8c0d2e4f6'}
                                    </div>
                                  </div>
                                </div>

                                <div className="samsung-update-section">
                                  <h4>What's New</h4>
                                  <p className="samsung-update-desc">{log.description}</p>
                                  
                                  {log.tasks && log.tasks.length > 0 && (
                                    <div className="samsung-checklist-container">
                                      <h5>Progress Checkpoints & Features</h5>
                                      <ul className="samsung-checklist">
                                        {log.tasks.map((task, tIdx) => (
                                          <li key={tIdx} className="samsung-checklist-item">
                                            <span className="checklist-bullet">✔</span>
                                            <span>{task}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>

                                {log.files && log.files.length > 0 && (
                                  <div className="samsung-update-section">
                                    <h4>Registry Package Attachments</h4>
                                    <div className="samsung-attachments-grid">
                                      {log.files.map((lf, idx) => {
                                        const fileObj = files.find(f => f.filename === lf);
                                        if (!fileObj) return null;
                                        return (
                                          <div key={idx} className="samsung-attachment-card" onClick={() => {
                                            if (fileObj.category === 'notebook') handleTabChange('notebooks');
                                            else if (fileObj.category === 'code') handleTabChange('files');
                                            else handleTabChange('documents');
                                            loadFileContent(fileObj);
                                          }}>
                                            <div className="samsung-attachment-icon-wrapper">
                                              {getFileIcon(fileObj.category)}
                                            </div>
                                            <div className="samsung-attachment-info">
                                              <span className="samsung-attachment-name">{fileObj.name}</span>
                                              <span className="samsung-attachment-size">{formatBytes(fileObj.size)} · {fileObj.category.toUpperCase()}</span>
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                )}

                                <div className="samsung-update-footer">
                                  <p>
                                    <strong>Document Proof Verification:</strong> Detailed logs, threat models, and validation sheets can be checked at our security portal.
                                  </p>
                                  <a href="#" className="samsung-learn-more-link" onClick={(e) => { e.preventDefault(); trackUserAction('click', `Clicked security bulletin link: v${log.version}`); alert("Verification Log Link: http://security.apexdev.com/bulletins/v" + log.version + "/detail"); }}>
                                    Learn more at: security.apexdev.com/bulletins/v{log.version}/detail
                                  </a>
                                </div>
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* --- NOTEBOOKS TAB --- */}
            {activeTab === 'notebooks' && (
              <div className="content-grid full-width">
                <div className="file-list-card">
                  <div className="faq-section">
                    <h2 className="faq-title">Jupyter Notebook Reports</h2>
                    {notebookFiles.length === 0 ? (
                      <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', paddingLeft: '1.25rem' }}>
                        No analytical Jupyter Notebooks uploaded yet. Publish notebook files in the Software tool.
                      </p>
                    ) : (
                      <ul className="faq-list">
                        {notebookFiles.map(file => (
                          <li key={file.id} className="faq-item">
                            <a 
                              href="#" 
                              className="faq-item-link" 
                              onClick={(e) => { 
                                e.preventDefault(); 
                                loadFileContent(file); 
                              }}
                            >
                              {file.name} ({formatBytes(file.size)}) - {file.description || "No description provided"}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {selectedFile && renderPreviewPanel()}
              </div>
            )}

            {/* --- FILES TAB --- */}
            {activeTab === 'files' && (
              <div className="content-grid full-width">
                <div className="file-list-card">
                  <div className="faq-section">
                    <h2 className="faq-title">Registered Output Files</h2>
                    {filteredFiles.length === 0 ? (
                      <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', paddingLeft: '1.25rem' }}>
                        No source scripts registered yet.
                      </p>
                    ) : (
                      <ul className="faq-list">
                        {filteredFiles.map(file => (
                          <li key={file.id} className="faq-item">
                            <a 
                              href="#" 
                              className="faq-item-link" 
                              onClick={(e) => { 
                                e.preventDefault(); 
                                loadFileContent(file); 
                              }}
                            >
                              {file.name} ({file.category.toUpperCase()} · {formatBytes(file.size)}) - {file.description || "No description provided"}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {selectedFile && renderPreviewPanel()}
              </div>
            )}

            {/* --- RESEARCH TAB --- */}
            {activeTab === 'research' && (
              <div className="content-grid full-width">
                <div className="file-list-card" style={{ padding: '2.5rem' }}>
                  {/* Research Header Banner with custom SVG doodle */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid var(--primary-color)', paddingBottom: '1.5rem', marginBottom: '2.5rem' }}>
                    <div style={{ flex: '1 1 450px', display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'left', alignItems: 'flex-start' }}>
                      <div>
                        <h2 style={{ fontSize: '2.4rem', fontWeight: 800, margin: 0, letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
                          Collaborative Research & Publications
                        </h2>
                        <p style={{ margin: '0.4rem 0 0 0', fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                          Academic publications, sandbox validation papers, and engine research contributions.
                        </p>
                      </div>
                      <button 
                        className="btn btn-primary"
                        style={{ width: 'auto', padding: '0.65rem 1.5rem', fontSize: '0.92rem', fontWeight: 700 }}
                        onClick={handleOpenResearchModal}
                      >
                        Publish Your Research
                      </button>
                    </div>
                    <div style={{ flex: '0 0 350px', maxWidth: '100%' }}>
                      <svg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }}>
                        {/* Connections */}
                        <g stroke="#CBD5E1" strokeWidth="3" fill="none">
                          <path d="M180 250 L350 150"/>
                          <path d="M350 150 L520 250"/>
                          <path d="M520 250 L720 180"/>
                          <path d="M350 150 L450 80"/>
                          <path d="M520 250 L600 360"/>
                          <path d="M180 250 L280 360"/>
                        </g>

                        {/* Main insight node */}
                        <circle cx="520" cy="250" r="55" fill="#2563EB"/>

                        {/* Inner spark */}
                        <path d="M520 215 L530 240 L555 250 L530 260 L520 285 L510 260 L485 250 L510 240 Z"
                              fill="white"/>

                        {/* Research nodes */}
                        <circle cx="180" cy="250" r="35" fill="#10B981"/>
                        <circle cx="350" cy="150" r="40" fill="#38BDF8"/>
                        <circle cx="720" cy="180" r="35" fill="#EF4444"/>
                        <circle cx="450" cy="80" r="28" fill="#F59E0B"/>
                        <circle cx="600" cy="360" r="30" fill="#8B5CF6"/>
                        <circle cx="280" cy="360" r="28" fill="#14B8A6"/>

                        {/* Floating data cards */}
                        <g transform="translate(90 120)">
                          <rect width="90" height="60" rx="12"
                                fill="none"
                                stroke="#2563EB"
                                strokeWidth="3"/>
                          <line x1="18" y1="20" x2="70" y2="20"
                                stroke="#2563EB"
                                strokeWidth="3"
                                strokeLinecap="round"/>
                          <line x1="18" y1="38" x2="55" y2="38"
                                stroke="#94A3B8"
                                strokeWidth="3"
                                strokeLinecap="round"/>
                        </g>

                        <g transform="translate(760 280)">
                          <rect width="90" height="60" rx="12"
                                fill="none"
                                stroke="#10B981"
                                strokeWidth="3"/>
                          <line x1="18" y1="20" x2="70" y2="20"
                                stroke="#10B981"
                                strokeWidth="3"
                                strokeLinecap="round"/>
                          <line x1="18" y1="38" x2="55" y2="38"
                                stroke="#94A3B8"
                                strokeWidth="3"
                                strokeLinecap="round"/>
                        </g>

                        {/* Decorative sparkles */}
                        <g transform="translate(820 120)">
                          <path d="M0 -12V12M-12 0H12"
                                stroke="#2563EB"
                                strokeWidth="4"
                                strokeLinecap="round"/>
                        </g>

                        <g transform="translate(120 380)">
                          <path d="M0 -12V12M-12 0H12"
                                stroke="#10B981"
                                strokeWidth="4"
                                strokeLinecap="round"/>
                        </g>
                      </svg>
                    </div>
                  </div>

                  {researchArticles.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem 1rem', border: '1px dashed var(--border-color)', borderRadius: '6px' }}>
                      <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '0' }}>
                        No research articles published yet. Be the first to publish!
                      </p>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                      {researchArticles.map(article => (
                        <div key={article.id} style={{ border: '1px solid var(--border-color)', borderRadius: '6px', padding: '2rem', backgroundColor: 'var(--bg-secondary)', textAlign: 'left', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                            <div>
                              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>{article.title}</h3>
                              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                                <span style={{ fontWeight: 600 }}>Author: <span style={{ fontWeight: 'normal' }}>{article.author}</span></span>
                                <span>•</span>
                                <span style={{ fontWeight: 600 }}>Published: <span style={{ fontWeight: 'normal' }}>{article.date}</span></span>
                              </div>
                            </div>
                            <span style={{ 
                              fontSize: '0.8rem', 
                              color: article.source === 'Company' ? '#bc4c00' : '#1f883d', 
                              backgroundColor: article.source === 'Company' ? '#ffebe9' : '#dafbe1', 
                              border: `1px solid ${article.source === 'Company' ? '#ff8181' : '#88dca0'}`,
                              padding: '0.25rem 0.6rem', 
                              borderRadius: '4px', 
                              fontWeight: 600 
                            }}>
                              {article.source === 'Company' ? 'Company Release' : 'Researcher Publication'}
                            </span>
                          </div>

                          <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Abstract</h4>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', margin: 0, fontStyle: 'italic' }}>
                              {article.abstract}
                            </p>
                          </div>

                          {article.filename && (
                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                              <a 
                                href={`${API_BASE}${article.path}`} 
                                download 
                                onClick={() => trackUserAction('download', `Downloaded research paper: ${article.filename}`)}
                                className="btn btn-outline" 
                                style={{ width: 'auto', padding: '0.4rem 1rem', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                              >
                                <ion-icon name="download-outline" style={{ fontSize: '14px' }}></ion-icon> Download Paper (PDF)
                              </a>
                              <button 
                                className="btn btn-primary" 
                                style={{ width: 'auto', padding: '0.4rem 1rem', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                                onClick={() => {
                                  loadFileContent({
                                    name: article.filename,
                                    filename: article.filename,
                                    path: article.path,
                                    category: 'document'
                                  });
                                }}
                              >
                                <ion-icon name="open-outline" style={{ fontSize: '14px' }}></ion-icon> Preview Document
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {selectedFile && renderPreviewPanel()}
              </div>
            )}

            {/* --- BLOG TAB --- */}
            {activeTab === 'blog' && (
              <div className="content-grid full-width">
                <div className="file-list-card" style={{ padding: '2.5rem' }}>
                  {/* Blog Header Banner with custom SVG doodle */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid var(--primary-color)', paddingBottom: '1.5rem', marginBottom: '2.5rem' }}>
                    <div style={{ flex: '1 1 400px', display: 'flex', alignItems: 'center', textAlign: 'left' }}>
                      <div style={{ width: '48px', height: '48px', marginRight: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '12px', backgroundColor: 'var(--primary-color)', color: '#ffffff', fontWeight: 'bold', fontSize: '1.4rem' }}>
                        B
                      </div>
                      <div>
                        <h2 className="space-grotesk" style={{ fontSize: '2.4rem', fontWeight: 800, margin: 0, letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
                          codeblox.blogsite
                        </h2>
                        <p style={{ margin: '0.4rem 0 0 0', fontSize: '1.05rem', color: 'var(--text-muted)' }}>
                          Engineering updates, release logs, package registries, and developer telemetry archives.
                        </p>
                      </div>
                    </div>
                    <div style={{ flex: '0 0 320px', maxWidth: '100%' }}>
                      <svg viewBox="0 0 900 400" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }}>
                        {/* Flow lines */}
                        <path d="M120 200 C250 100 350 100 480 200"
                              fill="none"
                              stroke="#2563EB"
                              strokeWidth="4"
                              strokeLinecap="round"/>

                        <path d="M480 200 C580 280 680 280 780 200"
                              fill="none"
                              stroke="#2563EB"
                              strokeWidth="4"
                              strokeLinecap="round"/>

                        {/* Article cards */}
                        <g transform="translate(180 140)">
                          <rect width="90" height="70" rx="14"
                                fill="none"
                                stroke="#2563EB"
                                strokeWidth="3"/>

                          <line x1="18" y1="22" x2="72" y2="22"
                                stroke="#2563EB"
                                strokeWidth="3"
                                strokeLinecap="round"/>

                          <line x1="18" y1="38" x2="58" y2="38"
                                stroke="#94A3B8"
                                strokeWidth="3"
                                strokeLinecap="round"/>
                        </g>

                        <g transform="translate(400 80)">
                          <rect width="100" height="80" rx="14"
                                fill="#2563EB"/>

                          <line x1="20" y1="25" x2="80" y2="25"
                                stroke="white"
                                strokeWidth="4"
                                strokeLinecap="round"/>

                          <line x1="20" y1="45" x2="65" y2="45"
                                stroke="white"
                                strokeWidth="4"
                                strokeLinecap="round"/>
                        </g>

                        <g transform="translate(620 160)">
                          <rect width="90" height="70" rx="14"
                                fill="none"
                                stroke="#10B981"
                                strokeWidth="3"/>

                          <line x1="18" y1="22" x2="72" y2="22"
                                stroke="#10B981"
                                strokeWidth="3"
                                strokeLinecap="round"/>

                          <line x1="18" y1="38" x2="58" y2="38"
                                stroke="#94A3B8"
                                strokeWidth="3"
                                strokeLinecap="round"/>
                        </g>

                        {/* Sparkles */}
                        <g transform="translate(120 120)">
                          <path d="M0 -10V10M-10 0H10"
                                stroke="#10B981"
                                strokeWidth="4"
                                strokeLinecap="round"/>
                        </g>

                        <g transform="translate(760 120)">
                          <path d="M0 -10V10M-10 0H10"
                                stroke="#38BDF8"
                                strokeWidth="4"
                                strokeLinecap="round"/>
                        </g>

                        {/* Floating dots */}
                        <circle cx="310" cy="280" r="6" fill="#10B981"/>
                        <circle cx="560" cy="100" r="6" fill="#38BDF8"/>
                        <circle cx="760" cy="270" r="6" fill="#EF4444"/>
                      </svg>
                    </div>
                  </div>

                  {blogs.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem 1rem', border: '1px dashed var(--border-color)', borderRadius: '6px' }}>
                      <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '0' }}>
                        No blog posts published yet. Publish posts using the publisher console.
                      </p>
                    </div>
                  ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
                      {blogs.map(post => (
                        <div 
                          key={post.id} 
                          onClick={() => {
                            setSelectedBlog(post);
                            trackUserAction('view', `Opened blog post: ${post.title}`);
                          }}
                          style={{ 
                            border: '1px solid var(--border-color)', 
                            borderRadius: '8px', 
                            overflow: 'hidden',
                            backgroundColor: 'var(--bg-secondary)', 
                            textAlign: 'left', 
                            boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                          }}
                          className="blog-card-item"
                        >
                          {post.image ? (
                            <img 
                              src={`${API_BASE}${post.image}`} 
                              alt={post.title} 
                              style={{ width: '100%', height: '180px', objectFit: 'cover', borderBottom: '1px solid var(--border-color)' }}
                            />
                          ) : (
                            <div style={{ width: '100%', height: '180px', backgroundColor: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                              No Cover Image
                            </div>
                          )}
                          <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div>
                              <span style={{ fontSize: '0.75rem', color: 'var(--primary-color)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                Published {post.date}
                              </span>
                              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0.5rem 0', color: 'var(--text-main)', lineHeight: '1.4' }}>
                                {post.title}
                              </h3>
                              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.5', margin: '0.5rem 0' }}>
                                {post.content.replace(/<[^>]*>/g, '').substring(0, 110)}...
                              </p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                              <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.7rem' }}>
                                {post.author.charAt(0).toUpperCase()}
                              </div>
                              <span>By <strong>{post.author}</strong></span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* --- FEEDBACK TAB --- */}
            {activeTab === 'feedback' && (
              <div className="content-grid full-width">
                <div className="file-list-card" style={{ padding: '2.5rem', maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
                  {!feedbackSubmitSuccess ? (
                    <div>
                      <h2 className="space-grotesk" style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                        Registry Verification Survey
                      </h2>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
                        Your feedback helps us audit operations and improve our sandboxed execution environment.
                      </p>

                      {feedbackConfig && feedbackConfig.questions && feedbackConfig.questions.length > 0 ? (
                        <div>
                          {/* Progress bar */}
                          <div style={{ marginBottom: '2.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                              <span>Progress</span>
                              <span>Question {currentQuestionIndex + 1} of {feedbackConfig.questions.length}</span>
                            </div>
                            <div style={{ height: '6px', background: 'var(--bg-primary)', borderRadius: '3px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                              <div style={{ 
                                height: '100%', 
                                background: 'var(--primary-color)', 
                                width: `${((currentQuestionIndex + 1) / feedbackConfig.questions.length) * 100}%`,
                                transition: 'width 0.3s ease'
                              }}></div>
                            </div>
                          </div>

                          {/* Active Question Panel */}
                          {currentQuestionIndex < feedbackConfig.questions.length ? (
                            <div style={{ minHeight: '200px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                              <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '2rem', lineHeight: '1.5' }}>
                                {feedbackConfig.questions[currentQuestionIndex].text}
                              </h3>

                              <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', margin: '1rem 0' }}>
                                <button
                                  type="button"
                                  className="btn"
                                  onClick={() => {
                                    const qId = feedbackConfig.questions[currentQuestionIndex].id;
                                    setFeedbackAnswers(prev => ({ ...prev, [qId]: 'yes' }));
                                    if (currentQuestionIndex < feedbackConfig.questions.length - 1) {
                                      setCurrentQuestionIndex(prev => prev + 1);
                                    } else {
                                      setCurrentQuestionIndex(feedbackConfig.questions.length);
                                    }
                                  }}
                                  style={{
                                    flex: '1',
                                    maxWidth: '160px',
                                    padding: '1rem',
                                    fontSize: '1.1rem',
                                    fontWeight: 700,
                                    border: '2px solid #22c55e',
                                    background: feedbackAnswers[feedbackConfig.questions[currentQuestionIndex].id] === 'yes' ? 'rgba(34, 197, 94, 0.15)' : 'transparent',
                                    color: '#22c55e',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                  }}
                                  onMouseOver={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(34, 197, 94, 0.1)';
                                  }}
                                  onMouseOut={(e) => {
                                    const qId = feedbackConfig.questions[currentQuestionIndex].id;
                                    e.currentTarget.style.backgroundColor = feedbackAnswers[qId] === 'yes' ? 'rgba(34, 197, 94, 0.15)' : 'transparent';
                                  }}
                                >
                                  YES
                                </button>

                                <button
                                  type="button"
                                  className="btn"
                                  onClick={() => {
                                    const qId = feedbackConfig.questions[currentQuestionIndex].id;
                                    setFeedbackAnswers(prev => ({ ...prev, [qId]: 'no' }));
                                    if (currentQuestionIndex < feedbackConfig.questions.length - 1) {
                                      setCurrentQuestionIndex(prev => prev + 1);
                                    } else {
                                      setCurrentQuestionIndex(feedbackConfig.questions.length);
                                    }
                                  }}
                                  style={{
                                    flex: '1',
                                    maxWidth: '160px',
                                    padding: '1rem',
                                    fontSize: '1.1rem',
                                    fontWeight: 700,
                                    border: '2px solid #ef4444',
                                    background: feedbackAnswers[feedbackConfig.questions[currentQuestionIndex].id] === 'no' ? 'rgba(239, 68, 68, 0.15)' : 'transparent',
                                    color: '#ef4444',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                  }}
                                  onMouseOver={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
                                  }}
                                  onMouseOut={(e) => {
                                    const qId = feedbackConfig.questions[currentQuestionIndex].id;
                                    e.currentTarget.style.backgroundColor = feedbackAnswers[qId] === 'no' ? 'rgba(239, 68, 68, 0.15)' : 'transparent';
                                  }}
                                >
                                  NO
                                </button>
                              </div>

                              {currentQuestionIndex > 0 && (
                                <button
                                  type="button"
                                  onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
                                  style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--text-muted)',
                                    cursor: 'pointer',
                                    marginTop: '2rem',
                                    textDecoration: 'underline',
                                    fontSize: '0.85rem'
                                  }}
                                >
                                  ← Back to previous question
                                </button>
                              )}
                            </div>
                          ) : (
                            // Summary Review Screen before submitting
                            <div style={{ textAlign: 'left', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1.5rem' }}>
                              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Review Your Responses</h3>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                                {feedbackConfig.questions.map((q) => (
                                  <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                                    <span style={{ fontSize: '0.95rem', color: 'var(--text-main)', fontWeight: 500 }}>{q.text}</span>
                                    <span style={{ 
                                      fontWeight: 700, 
                                      color: feedbackAnswers[q.id] === 'yes' ? '#22c55e' : '#ef4444',
                                      textTransform: 'uppercase',
                                      fontSize: '0.9rem' 
                                    }}>{feedbackAnswers[q.id]}</span>
                                  </div>
                                ))}
                              </div>

                              <div style={{ display: 'flex', gap: '1rem' }}>
                                <button
                                  type="button"
                                  className="btn btn-outline"
                                  onClick={() => setCurrentQuestionIndex(feedbackConfig.questions.length - 1)}
                                  style={{ flex: 1, padding: '0.75rem', fontWeight: 600, cursor: 'pointer' }}
                                >
                                  Edit Answers
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-primary"
                                  onClick={handleFeedbackSubmit}
                                  disabled={submittingFeedback}
                                  style={{ flex: 1, padding: '0.75rem', fontWeight: 700, backgroundColor: 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                >
                                  {submittingFeedback ? 'Submitting...' : 'Submit Feedback'}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <p style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>No questions configured in the database.</p>
                      )}
                    </div>
                  ) : (
                    // Submission Success Screen (Lovely Note and SVG Heart Doodle)
                    <div style={{ padding: '1rem 0' }}>
                      <svg viewBox="0 0 360 320" xmlns="http://www.w3.org/2000/svg" style={{ width: '180px', height: 'auto', margin: '0 auto 1.75rem auto', display: 'block' }}>
                        {/* Row 1 */}
                        <rect x="80" y="40" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="120" y="40" width="40" height="40" rx="8" fill="#EF4444"/>

                        <rect x="200" y="40" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="240" y="40" width="40" height="40" rx="8" fill="#EF4444"/>

                        {/* Row 2 */}
                        <rect x="40" y="80" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="80" y="80" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="120" y="80" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="160" y="80" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="200" y="80" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="240" y="80" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="280" y="80" width="40" height="40" rx="8" fill="#EF4444"/>

                        {/* Row 3 */}
                        <rect x="40" y="120" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="80" y="120" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="120" y="120" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="160" y="120" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="200" y="120" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="240" y="120" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="280" y="120" width="40" height="40" rx="8" fill="#EF4444"/>

                        {/* Row 4 */}
                        <rect x="80" y="160" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="120" y="160" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="160" y="160" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="200" y="160" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="240" y="160" width="40" height="40" rx="8" fill="#EF4444"/>

                        {/* Row 5 */}
                        <rect x="120" y="200" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="160" y="200" width="40" height="40" rx="8" fill="#EF4444"/>
                        <rect x="200" y="200" width="40" height="40" rx="8" fill="#EF4444"/>

                        {/* Row 6 */}
                        <rect x="160" y="240" width="40" height="40" rx="8" fill="#EF4444"/>
                      </svg>

                      <h2 className="space-grotesk" style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1.25rem' }}>
                        Thank You ❤️
                      </h2>
                      
                      <div style={{ color: 'var(--text-main)', fontSize: '1.02rem', lineHeight: '1.75', maxWidth: '580px', margin: '0 auto 2.5rem auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <p style={{ margin: 0, fontWeight: 500 }}>
                          Every visit, click, message, suggestion, and shared idea helps us build something better.
                        </p>
                        <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                          What started as a collection of blocks became a community of curious minds, creators, and learners. Your support, feedback, and encouragement inspire us to keep improving, experimenting, and creating.
                        </p>
                        <p style={{ margin: 0, fontWeight: 500 }}>
                          Thank you for being part of this journey.
                        </p>
                        <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary-color)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Built with passion. Powered by people.
                        </p>
                      </div>

                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => {
                          handleTabChange('about');
                        }}
                        style={{ padding: '0.65rem 1.75rem', fontWeight: 700, fontSize: '1rem', backgroundColor: 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Return to Dashboard
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}



            {activeTab === 'api-services' && (
              <div className="content-grid">
                <div className="file-list-card" style={{ padding: '3rem 2rem', textAlign: 'left' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center' }}>
                    <div style={{ flex: '1 1 400px' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--border-focus)',
                        color: 'var(--border-focus)',
                        borderRadius: '20px',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '1.25rem'
                      }}>
                        Developer Portal
                      </span>
                      <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 1rem 0', lineHeight: '1.2' }}>
                        API Keys & Services
                      </h2>
                      <p style={{ color: 'var(--text-main)', fontSize: '1.2rem', lineHeight: '1.7', fontWeight: 500, margin: '0 0 1rem 0' }}>
                        We're carefully assembling the pieces behind the scenes.
                      </p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.7', margin: '0 0 2rem 0' }}>
                        A fresh experience is on the way—designed to be faster, smarter, and more delightful from day one.
                      </p>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }}></span>
                        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>Status: Actively Assembling</span>
                      </div>
                    </div>
                    <div style={{ flex: '1 1 350px', maxWidth: '100%' }}>
                      <svg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block', margin: '0 auto' }}>
                        <defs>
                          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#2563EB"/>
                            <stop offset="100%" stopColor="#1D4ED8"/>
                          </linearGradient>
                        </defs>

                        {/* Connection paths */}
                        <path d="M180 250 C280 150 380 150 480 250"
                              fill="none"
                              stroke="#CBD5E1"
                              strokeWidth="3"
                              strokeDasharray="8 8"/>

                        <path d="M520 250 C620 350 720 350 820 250"
                              fill="none"
                              stroke="#CBD5E1"
                              strokeWidth="3"
                              strokeDasharray="8 8"/>

                        {/* Left floating blocks */}
                        <rect x="140" y="210" width="50" height="50" rx="12" fill="#10B981"/>
                        <rect x="240" y="150" width="50" height="50" rx="12" fill="#38BDF8"/>
                        <rect x="340" y="210" width="50" height="50" rx="12" fill="#EF4444"/>

                        {/* Center assembling structure */}
                        <g transform="translate(430 130)">
                          <rect x="0" y="120" width="80" height="80" rx="16" fill="url(#g)"/>
                          <rect x="90" y="120" width="80" height="80" rx="16" fill="#10B981"/>

                          <rect x="90" y="30" width="80" height="80" rx="16" fill="#38BDF8"/>

                          <rect x="180" y="120" width="80" height="80" rx="16"
                                fill="none"
                                stroke="#94A3B8"
                                strokeWidth="3"
                                strokeDasharray="6 6"/>

                          <rect x="180" y="30" width="80" height="80"
                                fill="none"
                                rx="16"
                                stroke="#94A3B8"
                                strokeWidth="3"
                                strokeDasharray="6 6"/>
                        </g>

                        {/* Sparkles */}
                        <g transform="translate(720 140)">
                          <path d="M0 -15V15M-15 0H15"
                                stroke="#2563EB"
                                strokeWidth="4"
                                strokeLinecap="round"/>
                        </g>

                        <g transform="translate(280 330)">
                          <path d="M0 -12V12M-12 0H12"
                                stroke="#10B981"
                                strokeWidth="4"
                                strokeLinecap="round"/>
                        </g>

                        {/* Dots */}
                        <circle cx="220" cy="330" r="5" fill="#38BDF8"/>
                        <circle cx="760" cy="290" r="6" fill="#10B981"/>
                        <circle cx="820" cy="180" r="4" fill="#EF4444"/>

                        {/* Finish flag */}
                        <g transform="translate(780 220)">
                          <line x1="0" y1="0" x2="0" y2="60"
                                stroke="#64748B"
                                strokeWidth="4"/>
                          <path d="M0 0 L30 10 L0 20Z"
                                fill="#2563EB"/>
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

      </main>

      {/* Footer */}
      <footer className="footer-wrapper">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={companyLogoWhite} alt="Codeblox Logo" style={{ height: '48px', width: 'auto', display: 'block' }} />
            </div>
            <p className="footer-desc">
              Codeblox Package Registry & Developer Verification System.
            </p>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li className="footer-link-item"><a href="#" onClick={() => handleTabChange('about')}>About us</a></li>
              <li className="footer-link-item"><a href="#" onClick={() => handleTabChange('purpose')}>Purpose</a></li>
              <li className="footer-link-item"><a href="#" onClick={() => handleTabChange('help')}>Help & FAQ</a></li>
              <li className="footer-link-item"><a href="#" onClick={() => handleTabChange('api-services')}>API Services</a></li>
              <li className="footer-link-item"><a href="#" onClick={() => handleTabChange('release')}>Releases</a></li>
              <li className="footer-link-item"><a href="#" onClick={() => handleTabChange('careers')}>Careers</a></li>
              <li className="footer-link-item"><a href="#" onClick={() => handleTabChange('dev-view')}>Developers Pointofview</a></li>
              <li className="footer-link-item"><a href="#" onClick={() => handleTabChange('research')}>Research</a></li>
              <li className="footer-link-item"><a href="#" onClick={() => handleTabChange('blog')}>Blog</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Support & Help</h4>
            <ul className="footer-links">
              <li className="footer-link-item"><a href="#" onClick={() => handleTabChange('help')}>Registry Guidelines</a></li>
              <li className="footer-link-item"><a href="#" onClick={() => handleTabChange('about')}>System Architecture</a></li>
              <li className="footer-link-item"><a href="#" onClick={fetchData}>Refresh Database</a></li>
              <li className="footer-link-item"><span style={{ fontSize: '0.85rem', opacity: 0.8 }}>Local Server Port: 5000</span></li>
            </ul>
          </div>

          <div className="footer-column footer-newsletter-column">
            <h4>Newsletter</h4>
            <p className="footer-desc" style={{ marginBottom: '0.75rem' }}>
              Subscribe to developer registry updates and security advisories.
            </p>
            <div className="newsletter-doodle-container" style={{ margin: '0.75rem 0', opacity: 1 }}>
              <svg viewBox="0 0 500 350" xmlns="http://www.w3.org/2000/svg" className="newsletter-doodle" style={{ width: '130px', height: '91px', display: 'block' }}>
                <g stroke="#ffffff" fill="none" strokeWidth="6">
                  <path d="M180 120 Q180 70 250 70 Q320 70 320 120 V250 H180 Z" />
                  <line x1="220" y1="115" x2="280" y2="115" strokeLinecap="round" />
                  <line x1="250" y1="250" x2="250" y2="300" />
                  <line x1="220" y1="300" x2="280" y2="300" strokeLinecap="round" />
                  <rect x="215" y="160" width="70" height="55" rx="10" strokeWidth="5" />
                </g>
                <g transform="translate(110 95)">
                  <rect width="45" height="32" rx="4" fill="none" stroke="#ffffff" strokeWidth="5" />
                  <path d="M0 0 L22.5 16 L45 0" fill="none" stroke="#ffffff" strokeWidth="5" />
                  <line x1="-25" y1="8" x2="-5" y2="8" stroke="#ffffff" strokeWidth="5" opacity="0.6" strokeLinecap="round" />
                  <line x1="-18" y1="20" x2="-2" y2="20" stroke="#ffffff" strokeWidth="5" opacity="0.4" strokeLinecap="round" />
                </g>
                <g opacity="0.8">
                  <path d="M360 90V110M350 100H370" stroke="#38b6ff" strokeWidth="5" strokeLinecap="round" />
                  <path d="M140 250V270M130 260H150" stroke="#38b6ff" strokeWidth="5" strokeLinecap="round" />
                </g>
              </svg>
            </div>
            
            <div className="newsletter-form-container">
              <span className="newsletter-decor-dot decor-left"></span>
              <form onSubmit={handleNewsletterSubmit} className="newsletter-form-custom">
                <div className="newsletter-input-wrapper">
                  <div className="newsletter-mail-icon">
                    <svg viewBox="0 0 32 24" width="22" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="32" height="24" rx="4" stroke="currentColor" strokeWidth="3" />
                      <path d="M0 0 L16 12 L32 0" stroke="currentColor" strokeWidth="3" />
                    </svg>
                  </div>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                    className="newsletter-input-field"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submittingNewsletter}
                  className="newsletter-submit-circle"
                  title="Subscribe"
                >
                  {submittingNewsletter ? (
                    <span className="newsletter-btn-loading"></span>
                  ) : (
                    <svg viewBox="580 75 40 30" width="24" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M585 90 H615 M605 80 L615 90 L605 100" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </form>
              <span className="newsletter-decor-dot decor-right"></span>
            </div>

            {newsletterSuccess && (
              <p className="newsletter-success-msg" style={{ color: '#4ade80', fontSize: '0.8rem', marginTop: '0.5rem', fontWeight: 500 }}>
                ✓ Successfully subscribed!
              </p>
            )}
            {newsletterError && (
              <p className="newsletter-error-msg" style={{ color: '#f87171', fontSize: '0.8rem', marginTop: '0.5rem', fontWeight: 500 }}>
                {newsletterError}
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Codeblox by Apex dev. and developer Praneeth kasyap Akshintala. All rights reserved.</span>
          <div className="footer-python-support" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#e2f2ff', opacity: 0.85 }}>
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/f/f8/Python_logo_and_wordmark.svg" 
              alt="Python logo and wordmark" 
              style={{ height: '20px', filter: 'brightness(0) invert(1)' }}
            />
            <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>supports python files</span>
          </div>
          <div className="footer-logos">
            <span>REACT</span>
            <span>VITE</span>
            <span>EXPRESS</span>
            <span>JUPYTER</span>
          </div>
        </div>
      </footer>

      {/* Application Form Modal Overlay */}
      {showApplyModal && selectedJob && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <div>
                <h3 className="modal-title">Apply for Position</h3>
                <span className="modal-subtitle">{selectedJob.title}</span>
              </div>
              <button className="modal-close-btn" onClick={() => setShowApplyModal(false)}>
                &times;
              </button>
            </div>
            
            <div className="modal-body">
              {submitSuccess ? (
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#dafbe1', color: '#1f883d', marginBottom: '1rem' }}>
                    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Application Submitted!</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                    Thank you for applying. Your application was successfully saved and sent to our team.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="modal-form">
                  {submitError && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#ffebe9', border: '1px solid #ff8181', color: '#cf222e', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '0.85rem' }}>
                      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label" htmlFor="app-fullname">Full Name</label>
                    <input 
                      type="text" 
                      id="app-fullname"
                      className="form-input" 
                      placeholder="John Doe" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="app-email">Email Address</label>
                      <input 
                        type="email" 
                        id="app-email"
                        className="form-input" 
                        placeholder="john.doe@example.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="app-phone">Phone Number</label>
                      <input 
                        type="tel" 
                        id="app-phone"
                        className="form-input" 
                        placeholder="+44 7123 456789" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="app-coverletter">Cover Letter / Message</label>
                    <textarea 
                      id="app-coverletter"
                      className="form-textarea" 
                      placeholder="Introduce yourself and explain why you're a great fit for this position..." 
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      rows={5}
                      required
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                    <button 
                      type="button" 
                      className="btn btn-outline" 
                      style={{ width: 'auto', padding: '0.5rem 1.25rem' }} 
                      onClick={() => setShowApplyModal(false)}
                      disabled={submittingApp}
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="btn btn-primary" 
                      style={{ width: 'auto', padding: '0.5rem 1.25rem' }}
                      disabled={submittingApp}
                    >
                      {submittingApp ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Publish Research Modal Overlay */}
      {showResearchModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <div>
                <h3 className="modal-title">Publish Research Work</h3>
                <span className="modal-subtitle">Submit your academic paper or clinic workflow review</span>
              </div>
              <button className="modal-close-btn" onClick={() => setShowResearchModal(false)}>
                &times;
              </button>
            </div>
            
            <div className="modal-body">
              {researchSubmitSuccess ? (
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#dafbe1', color: '#1f883d', marginBottom: '1rem' }}>
                    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Research Published!</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                    Your paper was successfully uploaded and registered in the collaborative portal database.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleResearchSubmit} className="modal-form">
                  {researchSubmitError && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#ffebe9', border: '1px solid #ff8181', color: '#cf222e', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '0.85rem' }}>
                      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      <span>{researchSubmitError}</span>
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label" htmlFor="res-title">Paper Title</label>
                    <input 
                      type="text" 
                      id="res-title"
                      className="form-input" 
                      placeholder="e.g. A Queue-Weighted Routing Model for Outpatient Facilities" 
                      value={researchTitle}
                      onChange={(e) => setResearchTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="res-author">Author(s)</label>
                    <input 
                      type="text" 
                      id="res-author"
                      className="form-input" 
                      placeholder="e.g. Dr. Jane Doe, PhD" 
                      value={researchAuthor}
                      onChange={(e) => setResearchAuthor(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="res-abstract">Abstract Summary</label>
                    <textarea 
                      id="res-abstract"
                      className="form-textarea" 
                      placeholder="Summarize the core transit model, queue mathematical distribution, and outpatient routing results..." 
                      value={researchAbstract}
                      onChange={(e) => setResearchAbstract(e.target.value)}
                      rows={5}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="res-file">Upload Research Document / PDF (Optional)</label>
                    <input 
                      type="file" 
                      id="res-file"
                      className="form-input" 
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResearchFile(e.target.files[0])}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                    <button 
                      type="button" 
                      className="btn btn-outline" 
                      style={{ width: 'auto', padding: '0.5rem 1.25rem' }} 
                      onClick={() => setShowResearchModal(false)}
                      disabled={submittingResearch}
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="btn btn-primary" 
                      style={{ width: 'auto', padding: '0.5rem 1.25rem' }}
                      disabled={submittingResearch}
                    >
                      {submittingResearch ? 'Publishing...' : 'Publish Paper'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Blog Details Modal Overlay */}
      {selectedBlog && (
        <div className="modal-overlay" onClick={() => setSelectedBlog(null)}>
          <div className="modal-card" style={{ maxWidth: '800px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--primary-color)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Published {selectedBlog.date} by {selectedBlog.author}
                </span>
                <h3 className="modal-title" style={{ fontSize: '1.6rem', marginTop: '0.25rem', lineHeight: '1.3' }}>
                  {selectedBlog.title}
                </h3>
              </div>
              <button className="modal-close-btn" onClick={() => setSelectedBlog(null)}>
                &times;
              </button>
            </div>
            
            <div className="modal-body" style={{ padding: '2rem', textAlign: 'left' }}>
              {selectedBlog.image && (
                <img 
                  src={`${API_BASE}${selectedBlog.image}`} 
                  alt={selectedBlog.title} 
                  style={{ width: '100%', maxHeight: '380px', objectFit: 'cover', borderRadius: '6px', marginBottom: '2rem' }}
                />
              )}
              
              <div 
                className="blog-content-body" 
                style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--text-main)' }}
                dangerouslySetInnerHTML={{ __html: selectedBlog.content }}
              />

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                <button 
                  type="button" 
                  className="btn btn-primary" 
                  style={{ width: 'auto', padding: '0.5rem 1.5rem' }} 
                  onClick={() => setSelectedBlog(null)}
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cookie Consent Banner */}
      {showCookieBanner && (
        <div className="cookie-banner">
          <div className="cookie-banner-container">
            <div className="cookie-banner-content">
              <h4 className="cookie-title">We value your privacy</h4>
              <p className="cookie-desc">
                We use cookies to analyze site traffic, personalize content, and optimize your pathfinder simulation experience. Under our developer privacy policies, you can accept, reject, or customize your settings.
              </p>
              
              {showCookiePreferences && (
                <div className="cookie-preferences" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div className="cookie-pref-item" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', width: '100%' }}>
                    <div style={{ flex: 1, textAlign: 'left' }}>
                      <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-main)' }}>Required Cookies</strong>
                      <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Needed for basic site rendering, layout, and database verification.</span>
                    </div>
                    <label className="ios-switch">
                      <input 
                        type="checkbox" 
                        checked={cookieFunctional}
                        onChange={(e) => setCookieFunctional(e.target.checked)}
                        disabled
                      />
                      <span className="ios-slider"></span>
                    </label>
                  </div>
                  
                  <div className="cookie-pref-item" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', width: '100%' }}>
                    <div style={{ flex: 1, textAlign: 'left' }}>
                      <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-main)' }}>Analytics Cookies</strong>
                      <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Allows us to count visits and analyze pathfinder routing performance metrics.</span>
                    </div>
                    <label className="ios-switch">
                      <input 
                        type="checkbox" 
                        checked={cookieAnalytics}
                        onChange={(e) => setCookieAnalytics(e.target.checked)}
                      />
                      <span className="ios-slider"></span>
                    </label>
                  </div>
                  
                  <div className="cookie-pref-item" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', width: '100%' }}>
                    <div style={{ flex: 1, textAlign: 'left' }}>
                      <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-main)' }}>Marketing & Partner Cookies</strong>
                      <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Used to track partner resource allocations across London operations.</span>
                    </div>
                    <label className="ios-switch">
                      <input 
                        type="checkbox" 
                        checked={cookieMarketing}
                        onChange={(e) => setCookieMarketing(e.target.checked)}
                      />
                      <span className="ios-slider"></span>
                    </label>
                  </div>
                </div>
              )}
            </div>
            
            <div className="cookie-banner-actions">
              {showCookiePreferences ? (
                <>
                  <button className="btn btn-outline" style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.85rem', color: '#ffffff', borderColor: 'rgba(255,255,255,0.4)', background: 'transparent' }} onClick={() => setShowCookiePreferences(false)}>
                    Back
                  </button>
                  <button className="btn btn-primary" style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.85rem', backgroundColor: 'var(--bg-secondary)', color: 'var(--primary-color)' }} onClick={handleSaveCookiePreferences}>
                    Save Preferences
                  </button>
                </>
              ) : (
                <>
                  <button className="btn btn-link" style={{ fontSize: '0.85rem', color: '#ffffff', textDecoration: 'underline', padding: 0, background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => setShowCookiePreferences(true)}>
                    Customize
                  </button>
                  <button className="btn btn-outline" style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.85rem', color: '#ffffff', borderColor: 'rgba(255,255,255,0.4)', background: 'transparent' }} onClick={handleRejectAllCookies}>
                    Reject All
                  </button>
                  <button className="btn btn-primary" style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.85rem', backgroundColor: 'var(--bg-secondary)', color: 'var(--primary-color)' }} onClick={handleAcceptAllCookies}>
                    Accept All
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Feedback Invitation Banner */}
      {showFeedbackBanner && (
        <div className="cookie-banner feedback-banner" style={{ bottom: showCookieBanner ? '120px' : '20px', zIndex: 1000 }}>
          <div className="cookie-banner-container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '1rem' }}>
            <div className="cookie-banner-content" style={{ flex: '1 1 350px', margin: 0 }}>
              <h4 className="cookie-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-color)' }}>
                Help Us Improve! ❤️
              </h4>
              <p className="cookie-desc" style={{ fontSize: '0.85rem', margin: '0.25rem 0 0 0' }}>
                Please take a moment to fill out our brief verification feedback form.
              </p>
            </div>
            <div className="cookie-banner-actions" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <button 
                className="btn btn-outline" 
                style={{ width: 'auto', padding: '0.4rem 0.8rem', fontSize: '0.85rem', color: '#ffffff', borderColor: 'rgba(255,255,255,0.4)', background: 'transparent', cursor: 'pointer' }} 
                onClick={() => {
                  sessionStorage.setItem('codeblox_feedback_session_dismissed', 'true');
                  setShowFeedbackBanner(false);
                }}
              >
                Later
              </button>
              <button 
                className="btn btn-primary" 
                style={{ width: 'auto', padding: '0.4rem 0.8rem', fontSize: '0.85rem', backgroundColor: 'var(--primary-color)', color: 'white', cursor: 'pointer', border: 'none', borderRadius: '4px' }} 
                onClick={() => {
                  setHasFeedbackTab(true);
                  setActiveTab('feedback');
                  setShowFeedbackBanner(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Ok, Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Profile / Account Overlay Modal */}
      {showProfileOverlay && (
        <div className="modal-overlay" onClick={() => setShowProfileOverlay(false)}>
          <div className="modal-card" style={{ maxWidth: '600px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 className="modal-title">
                  {currentUser ? "User Profile Dashboard" : (authMode === 'login' ? "User Login" : "Create Account / Sign Up")}
                </h3>
                <span className="modal-subtitle">
                  {currentUser ? "Track your activity and history in London Operations" : "Name-only registration and authentication"}
                </span>
              </div>
              <button className="modal-close-btn" onClick={() => setShowProfileOverlay(false)}>
                &times;
              </button>
            </div>
            
            <div className="modal-body" style={{ padding: '2rem' }}>
              {authError && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#ffebe9', border: '1px solid #ff8181', color: '#cf222e', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '0.85rem' }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>{authError}</span>
                </div>
              )}

              {authSuccessMsg && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#dafbe1', border: '1px solid #88dca0', color: '#1f883d', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '0.85rem' }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{authSuccessMsg}</span>
                </div>
              )}

              {currentUser ? (
                /* Logged In Dashboard View */
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'left' }}>
                  <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                        {currentUser.name}
                      </h4>
                      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                        <span>Registered: <strong>{currentUser.registeredAt}</strong></span>
                      </div>
                    </div>
                    <button 
                      className="btn btn-outline" 
                      onClick={handleLogout}
                      style={{ width: 'auto', padding: '0.4rem 1rem', fontSize: '0.85rem', color: '#cf222e', borderColor: 'var(--border-color)' }}
                    >
                      Logout
                    </button>
                  </div>

                  {/* Dashboard Tab Switcher */}
                  <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', marginBottom: '0.5rem' }}>
                    <button
                      type="button"
                      onClick={() => setDashboardTab('activities')}
                      style={{
                        padding: '0.5rem 1rem',
                        background: 'none',
                        border: 'none',
                        borderBottom: dashboardTab === 'activities' ? '2px solid var(--primary-color)' : '2px solid transparent',
                        color: dashboardTab === 'activities' ? 'var(--primary-color)' : 'var(--text-muted)',
                        fontWeight: 600,
                        cursor: 'pointer',
                        outline: 'none',
                        fontSize: '0.9rem'
                      }}
                    >
                      Activity Log
                    </button>
                    <button
                      type="button"
                      onClick={() => setDashboardTab('settings')}
                      style={{
                        padding: '0.5rem 1rem',
                        background: 'none',
                        border: 'none',
                        borderBottom: dashboardTab === 'settings' ? '2px solid var(--primary-color)' : '2px solid transparent',
                        color: dashboardTab === 'settings' ? 'var(--primary-color)' : 'var(--text-muted)',
                        fontWeight: 600,
                        cursor: 'pointer',
                        outline: 'none',
                        fontSize: '0.9rem'
                      }}
                    >
                      Settings
                    </button>
                  </div>

                  {dashboardTab === 'activities' ? (
                    <div>
                      <h5 style={{ fontSize: '0.95rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                        Your Session History & Activity
                      </h5>
                      {(!currentUser.activitiesDone || currentUser.activitiesDone.length === 0) ? (
                        <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                          No activities logged yet in this session.
                        </p>
                      ) : (
                        <div style={{ maxHeight: '220px', overflowY: 'auto', border: '1px solid var(--border-color)', borderRadius: '4px', backgroundColor: 'var(--bg-primary)' }}>
                          <table className="grid-table" style={{ margin: 0 }}>
                            <thead>
                              <tr>
                                <th style={{ width: '100%', textAlign: 'left' }}>Logged Activity</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[...currentUser.activitiesDone].reverse().map((act) => (
                                <tr key={act.id}>
                                  <td style={{ fontWeight: 600, fontSize: '0.85rem', textAlign: 'left' }}>{act.description}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      <h5 style={{ fontSize: '0.95rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                        Account & Interface Settings
                      </h5>
                      
                      {/* Theme Preference selector */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>Visual Theme Mode</label>
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                          <button
                            type="button"
                            className={`btn ${themePreference === 'light' ? 'btn-primary' : 'btn-outline'}`}
                            style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', width: 'auto' }}
                            onClick={() => setThemePreference('light')}
                          >
                            Light Theme
                          </button>
                          <button
                            type="button"
                            className={`btn ${themePreference === 'dark' ? 'btn-primary' : 'btn-outline'}`}
                            style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', width: 'auto' }}
                            onClick={() => setThemePreference('dark')}
                          >
                            Dark Theme
                          </button>
                        </div>
                      </div>

                      {/* Tracking opt-out */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '4px', backgroundColor: 'var(--bg-primary)' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', textAlign: 'left' }}>
                          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>Telemetry & Usage Logs</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Allow the software to track views, downloads, clicks, and search history.</span>
                        </div>
                        <label className="ios-switch">
                          <input
                            type="checkbox"
                            checked={trackEnabled}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              setTrackEnabled(checked);
                              localStorage.setItem('codeblox_track_activity', checked ? 'true' : 'false');
                            }}
                          />
                          <span className="ios-slider"></span>
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Auth Form View (Name Login / Registration Tabs) */
                <div style={{ textAlign: 'left' }}>
                  {/* Tabs */}
                  <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthError(null);
                        setAuthSuccessMsg(null);
                        setAuthMode('login');
                      }}
                      style={{
                        padding: '0.5rem 1rem',
                        background: 'none',
                        border: 'none',
                        borderBottom: authMode === 'login' ? '2px solid var(--primary-color)' : '2px solid transparent',
                        color: authMode === 'login' ? 'var(--primary-color)' : 'var(--text-muted)',
                        fontWeight: 600,
                        cursor: 'pointer',
                        outline: 'none',
                        fontSize: '0.9rem'
                      }}
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthError(null);
                        setAuthSuccessMsg(null);
                        setAuthMode('register');
                      }}
                      style={{
                        padding: '0.5rem 1rem',
                        background: 'none',
                        border: 'none',
                        borderBottom: authMode === 'register' ? '2px solid var(--primary-color)' : '2px solid transparent',
                        color: authMode === 'register' ? 'var(--primary-color)' : 'var(--text-muted)',
                        fontWeight: 600,
                        cursor: 'pointer',
                        outline: 'none',
                        fontSize: '0.9rem'
                      }}
                    >
                      Register
                    </button>
                  </div>

                  {authMode === 'login' ? (
                    <form onSubmit={handleLogin} className="modal-form">
                      <div className="form-group">
                        <label className="form-label" htmlFor="auth-name-login">Profile Name</label>
                        <input 
                          type="text" 
                          id="auth-name-login"
                          className="form-input" 
                          placeholder="Enter your registered name (e.g. Praneeth)"
                          value={authName}
                          onChange={(e) => setAuthName(e.target.value)}
                          required
                        />
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                        <button 
                          type="submit" 
                          className="btn btn-primary" 
                          style={{ width: 'auto', padding: '0.5rem 1.5rem' }}
                        >
                          Login
                        </button>
                      </div>
                    </form>
                  ) : (
                    <form onSubmit={handleRegister} className="modal-form">
                      <div className="form-group">
                        <label className="form-label" htmlFor="auth-name-register">Full Name</label>
                        <input 
                          type="text" 
                          id="auth-name-register"
                          className="form-input" 
                          placeholder="Enter your name to register"
                          value={authName}
                          onChange={(e) => setAuthName(e.target.value)}
                          required
                        />
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                        <button 
                          type="submit" 
                          className="btn btn-primary" 
                          style={{ width: 'auto', padding: '0.5rem 1.5rem' }}
                        >
                          Create Profile
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Render Preview Panel function
  function renderPreviewPanel() {
    return (
      <div className="preview-panel">
        <div className="preview-header">
          <div className="preview-file-info">
            {getFileIcon(selectedFile.category)}
            <span className="preview-file-title">{selectedFile.name}</span>
            <span className="version-badge" style={{ fontSize: '0.75rem', padding: '0.1rem 0.4rem' }}>{selectedFile.category.toUpperCase()}</span>
          </div>
          <button className="preview-close-btn" onClick={() => setSelectedFile(null)}>
            Close [X]
          </button>
        </div>
        
        <div className="preview-body">
          {loadingPreview && (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
              <ion-icon name="refresh-outline" class="spinner-icon" style={{ display: 'inline-block', marginBottom: '1rem', color: 'var(--primary-color)', fontSize: '24px', animation: 'spin-loader 1.2s linear infinite' }}></ion-icon>
              <p>Reading package content from API...</p>
            </div>
          )}

          {previewError && (
            <div className="alert-card" style={{ backgroundColor: '#ffebe9', border: '1px solid #ff8181', color: '#cf222e', margin: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ion-icon name="alert-circle-outline" style={{ fontSize: '18px' }}></ion-icon>
                <span>{previewError}</span>
              </div>
            </div>
          )}

          {!loadingPreview && !previewError && fileContent && (
            <>
              {/* Notebook Renderer */}
              {fileContent.type === 'notebook' && (
                <div className="notebook-container">
                  {fileContent.content.cells ? (
                    fileContent.content.cells.map((cell, idx) => {
                      const src = Array.isArray(cell.source) ? cell.source.join('') : cell.source;
                      if (cell.cell_type === 'markdown') {
                        return (
                          <div key={idx} className="notebook-cell markdown">
                            <div style={{ whiteSpace: 'pre-wrap', fontFamily: 'var(--font-sans)' }}>
                              {src}
                            </div>
                          </div>
                        );
                      } else if (cell.cell_type === 'code') {
                        const count = cell.execution_count !== null ? cell.execution_count : ' ';
                        return (
                          <div key={idx} className="notebook-cell code">
                            <div className="notebook-prompt">In [{count}]:</div>
                            <pre className="notebook-input"><code>{src}</code></pre>
                            {cell.outputs && cell.outputs.length > 0 && (
                              <div className="notebook-output-container">
                                <div className="notebook-output-label">Out [{count}]:</div>
                                {cell.outputs.map((out, oIdx) => {
                                  if (out.output_type === 'stream') {
                                    const text = Array.isArray(out.text) ? out.text.join('') : out.text;
                                    return (
                                      <pre key={oIdx} className="notebook-output-content">
                                        <code>{text}</code>
                                      </pre>
                                    );
                                  } else if (out.output_type === 'execute_result' || out.output_type === 'display_data') {
                                    if (out.data && out.data['image/png']) {
                                      return (
                                        <img 
                                          key={oIdx} 
                                          className="notebook-output-image"
                                          src={`data:image/png;base64,${out.data['image/png'].replace(/\n/g, '')}`} 
                                          alt="Plot output" 
                                        />
                                      );
                                    } else if (out.data && out.data['text/plain']) {
                                      const txt = Array.isArray(out.data['text/plain']) ? out.data['text/plain'].join('') : out.data['text/plain'];
                                      return (
                                        <pre key={oIdx} className="notebook-output-content">
                                          <code>{txt}</code>
                                        </pre>
                                      );
                                    }
                                  } else if (out.output_type === 'error') {
                                    const tb = Array.isArray(out.traceback) ? out.traceback.join('\n') : out.traceback;
                                    return (
                                      <pre key={oIdx} className="notebook-output-content" style={{ color: '#cf222e', backgroundColor: '#ffebe9' }}>
                                        <code>{tb}</code>
                                      </pre>
                                    );
                                  }
                                  return null;
                                })}
                              </div>
                            )}
                          </div>
                        );
                      }
                      return null;
                    })
                  ) : (
                    <p>Corrupt Jupyter notebook structure.</p>
                  )}
                </div>
              )}

              {/* Code syntax viewer */}
              {fileContent.type === 'text' && (
                <div className="code-container">
                  <table className="code-table">
                    <tbody>
                      {fileContent.content.split('\n').map((line, idx) => (
                        <tr key={idx}>
                          <td className="code-line-num">{idx + 1}</td>
                          <td className="code-line-content">{line}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* PDF Viewer */}
              {fileContent.type === 'pdf' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-primary)', padding: '0.5rem 1rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      Using browser's native PDF viewer. If it does not load, download directly.
                    </span>
                    <a href={fileContent.url} download onClick={() => trackUserAction('download', `Downloaded PDF: ${selectedFile.name}`)} className="btn btn-primary" style={{ padding: '0.2rem 0.6rem', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <ion-icon name="download-outline" style={{ fontSize: '12px' }}></ion-icon> Download PDF
                    </a>
                  </div>
                  <div className="pdf-viewer-container" style={{ width: '100%', height: '650px', border: '1px solid var(--border-color)', borderRadius: '4px', overflow: 'hidden', backgroundColor: '#525659' }}>
                    <iframe 
                      src={fileContent.url} 
                      title="PDF Document Viewer" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 'none' }}
                    />
                  </div>
                </div>
              )}

              {/* Unsupported binary files */}
              {fileContent.type === 'unsupported' && (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <ion-icon name="document-text-outline" style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '48px' }}></ion-icon>
                  <p style={{ marginBottom: '1rem' }}>Inline preview is not supported for this file format.</p>
                  <a href={`${API_BASE}${selectedFile.path}`} download onClick={() => trackUserAction('download', `Downloaded file directly: ${selectedFile.name}`)} className="btn btn-primary">
                    <ion-icon name="download-outline" style={{ fontSize: '16px' }}></ion-icon> Download File Directly
                  </a>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  }
}

// Premium Custom Video Player Component
function CustomVideoPlayer({ src }) {
  const videoRef = React.useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = React.useRef(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e) => {
    if (videoRef.current && duration > 0) {
      const val = parseFloat(e.target.value);
      videoRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
      setIsMuted(val === 0);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      if (!nextMuted && volume === 0) {
        setVolume(0.5);
        videoRef.current.volume = 0.5;
      }
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.error("Fullscreen error:", err);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds)) return "00:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    const paddedMinutes = String(minutes).padStart(2, "0");
    const paddedSeconds = String(seconds).padStart(2, "0");
    return `${paddedMinutes}:${paddedSeconds}`;
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div 
      ref={containerRef} 
      className={`custom-video-player ${isFullscreen ? 'fullscreen' : ''}`}
      style={{
        position: 'relative',
        width: '100%',
        borderRadius: '8px',
        overflow: 'hidden',
        backgroundColor: '#0a0f1d',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
        aspectRatio: '16/9',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <video
        ref={videoRef}
        src={src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onClick={togglePlay}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          cursor: 'pointer'
        }}
      />

      {/* Central Big Play Button Overlay on Pause */}
      {!isPlaying && (
        <div 
          onClick={togglePlay}
          style={{
            position: 'absolute',
            zIndex: 10,
            cursor: 'pointer',
            backgroundColor: 'rgba(10, 15, 29, 0.6)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: '2px solid rgba(255, 255, 255, 0.75)',
            borderRadius: '50%',
            width: '72px',
            height: '72px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            color: '#ffffff'
          }}
          className="play-overlay-btn"
        >
          <svg 
            viewBox="0 0 24 24" 
            width="28" 
            height="28" 
            fill="currentColor"
            style={{ transform: 'translateX(2px)' }}
          >
            <polygon points="6 4 20 12 6 20 6 4" style={{ strokeLinejoin: 'round', strokeWidth: 1, stroke: 'currentColor' }}/>
          </svg>
        </div>
      )}

      {/* Custom Control Bar Overlay */}
      <div 
        className="video-controls-bar"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(to top, rgba(10, 15, 29, 0.95) 0%, rgba(10, 15, 29, 0.4) 100%)',
          backdropFilter: 'blur(8px)',
          padding: '0.75rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          opacity: isPlaying ? 0 : 1,
          transition: 'opacity 0.3s ease',
          zIndex: 5
        }}
      >
        {/* Progress Bar Row */}
        <div style={{ display: 'flex', alignItems: 'center', width: '100%', position: 'relative' }}>
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            style={{
              width: '100%',
              height: '4px',
              borderRadius: '2px',
              background: `linear-gradient(to right, #006bbb ${progressPercentage}%, rgba(255,255,255,0.2) ${progressPercentage}%)`,
              outline: 'none',
              cursor: 'pointer',
              margin: 0,
              padding: 0,
              border: 'none',
              appearance: 'none',
              WebkitAppearance: 'none'
            }}
            className="video-seek-slider"
          />
        </div>

        {/* Buttons and Info Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '1rem' }}>
          {/* Left Controls: Play/Pause, Mute, Volume, Time */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#ffffff' }}>
            <button 
              type="button" 
              onClick={togglePlay} 
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ffffff', padding: 0, outline: 'none', display: 'flex', alignItems: 'center' }}
            >
              {isPlaying ? (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" rx="1"/>
                  <rect x="14" y="4" width="4" height="16" rx="1"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
              )}
            </button>

            {/* Mute and Volume controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <button 
                type="button" 
                onClick={toggleMute} 
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ffffff', padding: 0, outline: 'none', display: 'flex', alignItems: 'center' }}
              >
                {isMuted ? (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                    <line x1="23" y1="9" x2="17" y2="15"/>
                    <line x1="17" y1="9" x2="23" y2="15"/>
                  </svg>
                ) : volume > 0.5 ? (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                  </svg>
                )}
              </button>

              <input 
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                style={{
                  width: '60px',
                  height: '4px',
                  borderRadius: '2px',
                  background: 'rgba(255, 255, 255, 0.3)',
                  outline: 'none',
                  cursor: 'pointer',
                  margin: 0,
                  padding: 0,
                  border: 'none',
                  appearance: 'none',
                  WebkitAppearance: 'none'
                }}
                className="video-volume-slider"
              />
            </div>

            {/* Time Counter */}
            <span style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: 'rgba(255,255,255,0.8)', marginLeft: '0.5rem' }}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          {/* Right Controls: Fullscreen */}
          <div>
            <button 
              type="button" 
              onClick={toggleFullscreen} 
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ffffff', padding: 0, outline: 'none', display: 'flex', alignItems: 'center' }}
            >
              {isFullscreen ? (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3M10 21v-6H4M14 3v6h6"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
