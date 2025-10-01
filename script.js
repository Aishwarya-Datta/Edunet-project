// GSAP Registration
gsap.registerPlugin(ScrollTrigger);

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const portfolioForm = document.getElementById('portfolioForm');
const portfolioModal = document.getElementById('portfolioModal');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !expanded);
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navigation Link Active State
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        const id = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${id}"]`);

        if (scrollPos >= top && scrollPos <= bottom) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

// Navbar Background on Scroll
function updateNavbarBackground() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
}

// Scroll Event Listeners
window.addEventListener('scroll', () => {
    updateActiveNavLink();
    updateNavbarBackground();
});

// GSAP Animations
function initGSAPAnimations() {
    // Hero Section Animation
    gsap.timeline()
        .from('.hero-title', { 
            duration: 1, 
            y: 50, 
            opacity: 0, 
            ease: 'power3.out' 
        })
        .from('.hero-subtitle', { 
            duration: 1, 
            y: 30, 
            opacity: 0, 
            ease: 'power3.out' 
        }, '-=0.5')
        .from('.hero-buttons .btn', { 
            duration: 0.8, 
            y: 30, 
            opacity: 0, 
            stagger: 0.2, 
            ease: 'power3.out' 
        }, '-=0.3');

    // Section Animations
    gsap.utils.toArray('section:not(.hero-section)').forEach(section => {
        gsap.from(section.querySelector('.section-title'), {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out'
        });
    });

    // Feature Cards Animation
    gsap.utils.toArray('.feature-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            delay: index * 0.1,
            ease: 'power3.out'
        });
    });

    // Contact Items Animation
    gsap.utils.toArray('.contact-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 30,
            opacity: 0,
            delay: index * 0.1,
            ease: 'power3.out'
        });
    });
}

// Portfolio Form Functions
function addProject() {
    const projectsContainer = document.getElementById('projectsContainer');
    const projectItem = document.createElement('div');
    projectItem.className = 'project-item';
    projectItem.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Project Title</label>
                <input type="text" name="projectTitle" placeholder="e.g., E-commerce Website">
            </div>
            <div class="form-group">
                <label>Technologies</label>
                <input type="text" name="projectTech" placeholder="e.g., React, Node.js, MongoDB">
            </div>
            <div class="form-group full-width">
                <label>Description</label>
                <textarea name="projectDesc" placeholder="Brief description of the project..."></textarea>
            </div>
        </div>
        <button type="button" class="btn btn-secondary" onclick="removeProject(this)" style="margin-top: 16px; padding: 8px 16px; font-size: 14px;">Remove Project</button>
    `;
    projectsContainer.appendChild(projectItem);
}

function removeProject(button) {
    button.parentElement.remove();
}

function addExperience() {
    const experienceContainer = document.getElementById('experienceContainer');
    const experienceItem = document.createElement('div');
    experienceItem.className = 'experience-item';
    experienceItem.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Title/Achievement</label>
                <input type="text" name="expTitle" placeholder="e.g., Software Developer Intern">
            </div>
            <div class="form-group">
                <label>Organization/Event</label>
                <input type="text" name="expOrg" placeholder="e.g., Tech Company Inc.">
            </div>
            <div class="form-group full-width">
                <label>Description</label>
                <textarea name="expDesc" placeholder="Description of your role or achievement..."></textarea>
            </div>
        </div>
        <button type="button" class="btn btn-secondary" onclick="removeExperience(this)" style="margin-top: 16px; padding: 8px 16px; font-size: 14px;">Remove Experience</button>
    `;
    experienceContainer.appendChild(experienceItem);
}

function removeExperience(button) {
    button.parentElement.remove();
}

function loadSampleData() {
    // Fill form with Aishwarya's data
    document.getElementById('fullName').value = 'Aishwarya D';
    document.getElementById('title').value = 'AI/ML Developer';
    document.getElementById('bio').value = 'Final-year B.Tech CSE (AI & ML) student passionate about AI/ML, building intelligent applications, and solving real-world problems.';
    
    document.getElementById('languages').value = 'Python, Java, C++';
    document.getElementById('frameworks').value = 'NumPy, Pandas, Scikit-learn, TensorFlow, Keras';
    document.getElementById('tools').value = 'Jupyter, VS Code, Git, Google Colab';
    document.getElementById('databases').value = 'MySQL, MongoDB';
    
    document.getElementById('email').value = 'aishwaryadatta77@gmail.com';
    document.getElementById('phone').value = '+91-8867295909';
    document.getElementById('location').value = 'Bangalore, India';
    document.getElementById('linkedin').value = 'https://linkedin.com/in/aishwarya-d-120620258';
    document.getElementById('github').value = 'https://github.com/Aishwarya-Datta';
    
    // Add sample projects
    const projectTitles = document.querySelectorAll('input[name="projectTitle"]');
    const projectTechs = document.querySelectorAll('input[name="projectTech"]');
    const projectDescs = document.querySelectorAll('textarea[name="projectDesc"]');
    
    if (projectTitles[0]) {
        projectTitles[0].value = 'Crop Detection using OpenCV and Roboflow';
        projectTechs[0].value = 'OpenCV, Roboflow API, Python';
        projectDescs[0].value = 'Maize crop detection with Roboflow API and OpenCV.';
    }
    
    // Add more projects
    addProject();
    setTimeout(() => {
        const newProjectTitles = document.querySelectorAll('input[name="projectTitle"]');
        const newProjectTechs = document.querySelectorAll('input[name="projectTech"]');
        const newProjectDescs = document.querySelectorAll('textarea[name="projectDesc"]');
        
        if (newProjectTitles[1]) {
            newProjectTitles[1].value = 'Mood-Based Media Recommendation Chatbot';
            newProjectTechs[1].value = 'Dialogflow CX, Vertex AI';
            newProjectDescs[1].value = 'Built with Dialogflow CX & Vertex AI to suggest content based on user mood.';
        }
    }, 100);
    
    // Add sample experience
    const expTitles = document.querySelectorAll('input[name="expTitle"]');
    const expOrgs = document.querySelectorAll('input[name="expOrg"]');
    const expDescs = document.querySelectorAll('textarea[name="expDesc"]');
    
    if (expTitles[0]) {
        expTitles[0].value = 'Smart India Hackathon 2024';
        expOrgs[0].value = 'Government of India';
        expDescs[0].value = 'GeoTrack AI (GNSS + AI + Cloud + Blockchain)';
    }
}

// Portfolio Generation
portfolioForm.addEventListener('submit', function(e) {
    e.preventDefault();
    generatePortfolio();
});

function generatePortfolio() {
    const formData = new FormData(portfolioForm);
    const data = {};
    
    // Extract form data
    for (let [key, value] of formData.entries()) {
        if (data[key]) {
            if (Array.isArray(data[key])) {
                data[key].push(value);
            } else {
                data[key] = [data[key], value];
            }
        } else {
            data[key] = value;
        }
    }
    
    // Generate portfolio HTML
    const portfolioHTML = createPortfolioHTML(data);
    
    // Show modal with generated portfolio
    showPortfolioModal(portfolioHTML);
}

function createPortfolioHTML(data) {
    const skills = {
        languages: data.languages ? data.languages.split(',').map(s => s.trim()) : [],
        frameworks: data.frameworks ? data.frameworks.split(',').map(s => s.trim()) : [],
        tools: data.tools ? data.tools.split(',').map(s => s.trim()) : [],
        databases: data.databases ? data.databases.split(',').map(s => s.trim()) : []
    };
    
    const projects = [];
    const projectTitles = Array.isArray(data.projectTitle) ? data.projectTitle : [data.projectTitle];
    const projectTechs = Array.isArray(data.projectTech) ? data.projectTech : [data.projectTech];
    const projectDescs = Array.isArray(data.projectDesc) ? data.projectDesc : [data.projectDesc];
    
    for (let i = 0; i < projectTitles.length; i++) {
        if (projectTitles[i]) {
            projects.push({
                title: projectTitles[i],
                tech: projectTechs[i] || '',
                description: projectDescs[i] || ''
            });
        }
    }
    
    const experiences = [];
    const expTitles = Array.isArray(data.expTitle) ? data.expTitle : [data.expTitle];
    const expOrgs = Array.isArray(data.expOrg) ? data.expOrg : [data.expOrg];
    const expDescs = Array.isArray(data.expDesc) ? data.expDesc : [data.expDesc];
    
    for (let i = 0; i < expTitles.length; i++) {
        if (expTitles[i]) {
            experiences.push({
                title: expTitles[i],
                org: expOrgs[i] || '',
                description: expDescs[i] || ''
            });
        }
    }
    
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.fullName} - Portfolio</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
        
        /* Navigation */
        .navbar { position: fixed; top: 0; left: 0; right: 0; background: rgba(255,255,255,0.95); backdrop-filter: blur(10px); z-index: 1000; padding: 16px 0; }
        .nav-container { display: flex; justify-content: space-between; align-items: center; }
        .brand { font-size: 24px; font-weight: 800; color: #6366f1; text-decoration: none; }
        .nav-menu { display: flex; list-style: none; gap: 32px; }
        .nav-link { text-decoration: none; color: #64748b; font-weight: 500; transition: color 0.3s; }
        .nav-link:hover { color: #6366f1; }
        
        /* Hero */
        .hero { min-height: 100vh; display: flex; align-items: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%); color: white; text-align: center; }
        .hero h1 { font-size: 3.5rem; margin-bottom: 16px; }
        .hero p { font-size: 20px; margin-bottom: 32px; opacity: 0.9; max-width: 600px; margin-left: auto; margin-right: auto; }
        .btn { display: inline-block; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; margin: 0 8px; transition: transform 0.3s; }
        .btn-primary { background: rgba(255,255,255,0.2); color: white; border: 2px solid rgba(255,255,255,0.3); }
        .btn-primary:hover { transform: translateY(-2px); }
        
        /* Sections */
        section { padding: 80px 0; }
        .section-title { text-align: center; font-size: 2.5rem; margin-bottom: 48px; color: #6366f1; }
        
        /* Skills */
        .skills { background: #f8fafc; }
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 32px; }
        .skill-category { background: white; padding: 24px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
        .skill-category h3 { color: #6366f1; margin-bottom: 16px; }
        .skill-chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .skill-chip { background: #6366f1; color: white; padding: 4px 12px; border-radius: 16px; font-size: 14px; }
        
        /* Projects */
        .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 32px; }
        .project-card { background: white; border-radius: 12px; padding: 24px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); transition: transform 0.3s; }
        .project-card:hover { transform: translateY(-4px); }
        .project-card h3 { color: #6366f1; margin-bottom: 12px; }
        .project-tech { color: #8b5cf6; font-size: 14px; margin-bottom: 8px; }
        
        /* Experience */
        .experience { background: #f8fafc; }
        .experience-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 32px; }
        .experience-card { background: white; padding: 24px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
        .experience-card h3 { color: #6366f1; margin-bottom: 8px; }
        .experience-org { color: #8b5cf6; font-weight: 500; margin-bottom: 12px; }
        
        /* Contact */
        .contact { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; text-align: center; }
        .contact .section-title { color: white; }
        .contact-info { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px; margin-top: 32px; }
        .contact-item { background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px; }
        .contact-item h4 { margin-bottom: 8px; }
        .contact-item a { color: rgba(255,255,255,0.9); text-decoration: none; }
        .contact-item a:hover { color: white; }
        
        /* Footer */
        .footer { background: #1f2937; color: #9ca3af; text-align: center; padding: 24px 0; }
        
        @media (max-width: 768px) {
            .hero h1 { font-size: 2.5rem; }
            .hero p { font-size: 16px; }
            .nav-menu { display: none; }
            .skills-grid, .projects-grid, .experience-grid, .contact-info { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="nav-container container">
            <a href="#home" class="brand">${data.fullName}</a>
            <ul class="nav-menu">
                <li><a href="#home" class="nav-link">Home</a></li>
                <li><a href="#skills" class="nav-link">Skills</a></li>
                <li><a href="#projects" class="nav-link">Projects</a></li>
                <li><a href="#experience" class="nav-link">Experience</a></li>
                <li><a href="#contact" class="nav-link">Contact</a></li>
            </ul>
        </div>
    </nav>

    <section id="home" class="hero">
        <div class="container">
            <h1>${data.fullName}</h1>
            <p>${data.bio}</p>
            <div>
                <a href="#projects" class="btn btn-primary">View Projects</a>
                <a href="#contact" class="btn btn-primary">Get In Touch</a>
            </div>
        </div>
    </section>

    ${skills.languages.length || skills.frameworks.length || skills.tools.length || skills.databases.length ? `
    <section id="skills" class="skills">
        <div class="container">
            <h2 class="section-title">Skills & Technologies</h2>
            <div class="skills-grid">
                ${skills.languages.length ? `
                <div class="skill-category">
                    <h3>Languages</h3>
                    <div class="skill-chips">
                        ${skills.languages.map(skill => `<span class="skill-chip">${skill}</span>`).join('')}
                    </div>
                </div>` : ''}
                ${skills.frameworks.length ? `
                <div class="skill-category">
                    <h3>Frameworks/Libraries</h3>
                    <div class="skill-chips">
                        ${skills.frameworks.map(skill => `<span class="skill-chip">${skill}</span>`).join('')}
                    </div>
                </div>` : ''}
                ${skills.tools.length ? `
                <div class="skill-category">
                    <h3>Tools</h3>
                    <div class="skill-chips">
                        ${skills.tools.map(skill => `<span class="skill-chip">${skill}</span>`).join('')}
                    </div>
                </div>` : ''}
                ${skills.databases.length ? `
                <div class="skill-category">
                    <h3>Databases</h3>
                    <div class="skill-chips">
                        ${skills.databases.map(skill => `<span class="skill-chip">${skill}</span>`).join('')}
                    </div>
                </div>` : ''}
            </div>
        </div>
    </section>` : ''}

    ${projects.length ? `
    <section id="projects">
        <div class="container">
            <h2 class="section-title">Featured Projects</h2>
            <div class="projects-grid">
                ${projects.map(project => `
                <div class="project-card">
                    <h3>${project.title}</h3>
                    ${project.tech ? `<div class="project-tech">${project.tech}</div>` : ''}
                    <p>${project.description}</p>
                </div>`).join('')}
            </div>
        </div>
    </section>` : ''}

    ${experiences.length ? `
    <section id="experience" class="experience">
        <div class="container">
            <h2 class="section-title">Experience & Achievements</h2>
            <div class="experience-grid">
                ${experiences.map(exp => `
                <div class="experience-card">
                    <h3>${exp.title}</h3>
                    ${exp.org ? `<div class="experience-org">${exp.org}</div>` : ''}
                    <p>${exp.description}</p>
                </div>`).join('')}
            </div>
        </div>
    </section>` : ''}

    <section id="contact" class="contact">
        <div class="container">
            <h2 class="section-title">Get In Touch</h2>
            <div class="contact-info">
                <div class="contact-item">
                    <h4>Email</h4>
                    <a href="mailto:${data.email}">${data.email}</a>
                </div>
                ${data.phone ? `
                <div class="contact-item">
                    <h4>Phone</h4>
                    <a href="tel:${data.phone}">${data.phone}</a>
                </div>` : ''}
                ${data.location ? `
                <div class="contact-item">
                    <h4>Location</h4>
                    <span>${data.location}</span>
                </div>` : ''}
                ${data.linkedin ? `
                <div class="contact-item">
                    <h4>LinkedIn</h4>
                    <a href="${data.linkedin}" target="_blank">View Profile</a>
                </div>` : ''}
                ${data.github ? `
                <div class="contact-item">
                    <h4>GitHub</h4>
                    <a href="${data.github}" target="_blank">View Projects</a>
                </div>` : ''}
                ${data.website ? `
                <div class="contact-item">
                    <h4>Website</h4>
                    <a href="${data.website}" target="_blank">Visit Site</a>
                </div>` : ''}
            </div>
        </div>
    </section>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2024 ${data.fullName}. All rights reserved.</p>
        </div>
    </footer>

    <script>
        gsap.registerPlugin(ScrollTrigger);
        
        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
        
        // Animations
        gsap.from('.hero h1', { duration: 1, y: 50, opacity: 0, ease: 'power3.out' });
        gsap.from('.hero p', { duration: 1, y: 30, opacity: 0, ease: 'power3.out', delay: 0.3 });
        gsap.from('.hero .btn', { duration: 0.8, y: 30, opacity: 0, stagger: 0.2, ease: 'power3.out', delay: 0.6 });
        
        gsap.utils.toArray('.skill-category, .project-card, .experience-card').forEach((el, i) => {
            gsap.from(el, {
                scrollTrigger: { trigger: el, start: 'top 85%' },
                duration: 0.8, y: 50, opacity: 0, delay: i * 0.1, ease: 'power3.out'
            });
        });
    </script>
</body>
</html>`;
}

function showPortfolioModal(html) {
    const preview = document.getElementById('portfolioPreview');
    preview.innerHTML = `<iframe srcdoc="${html.replace(/"/g, '&quot;')}" style="width: 100%; height: 100%; border: none; border-radius: 8px;"></iframe>`;
    
    portfolioModal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Store generated HTML for download
    window.generatedPortfolioHTML = html;
}

function closePortfolioModal() {
    portfolioModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function downloadPortfolio() {
    if (window.generatedPortfolioHTML) {
        const blob = new Blob([window.generatedPortfolioHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'portfolio.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

function copyPortfolioCode() {
    if (window.generatedPortfolioHTML) {
        navigator.clipboard.writeText(window.generatedPortfolioHTML).then(() => {
            alert('Portfolio code copied to clipboard!');
        });
    }
}

function editPortfolio() {
    closePortfolioModal();
    document.getElementById('generator').scrollIntoView({ behavior: 'smooth' });
}

function generateSamplePortfolio() {
    loadSampleData();
    setTimeout(() => {
        generatePortfolio();
    }, 500);
}

function viewFullDemo() {
    generateSamplePortfolio();
}

// Close modal when clicking outside
portfolioModal.addEventListener('click', (e) => {
    if (e.target === portfolioModal) {
        closePortfolioModal();
    }
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initGSAPAnimations();
    updateActiveNavLink();
});

// Window resize handler
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    }
    
    if (window.ScrollTrigger) {
        ScrollTrigger.refresh();
    }
});

// Performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const debouncedUpdateActiveNavLink = debounce(updateActiveNavLink, 10);
const debouncedUpdateNavbarBackground = debounce(updateNavbarBackground, 10);

window.addEventListener('scroll', () => {
    debouncedUpdateActiveNavLink();
    debouncedUpdateNavbarBackground();
});