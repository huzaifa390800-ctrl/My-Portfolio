document.addEventListener('DOMContentLoaded', function() {
    
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    const themeText = themeToggle.querySelector('span') || themeToggle;
    
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const currentTheme = localStorage.getItem('theme');
    
    if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
        setDarkTheme();
    } else {
        setLightTheme();
    }
    
    
    themeToggle.addEventListener('click', function() {
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
            setLightTheme();
        } else {
            setDarkTheme();
        }
    });
    
    function setDarkTheme() {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.className = 'bi bi-sun-fill';
        themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
        localStorage.setItem('theme', 'dark');
    }
    
    function setLightTheme() {
        document.documentElement.removeAttribute('data-theme');
        themeIcon.className = 'bi bi-moon-fill';
        themeToggle.innerHTML = '<i class="bi bi-moon-fill"></i>';
        localStorage.setItem('theme', 'light');
    }
    
    
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    function updateActiveLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
    
    updateActiveLink();
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    const socialLinks = document.querySelectorAll('footer a[href="#"]');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.querySelector('i').className.includes('github') ? 'GitHub' : 'LinkedIn';
            alert(`In a real portfolio, this would link to your ${platform} profile.\nAdd your actual URL in the href attribute.`);
        });
    });
    
    console.log('Welcome to Muhammad Huzifa\'s Portfolio!');
    console.log('This site features a dark/light theme toggle and interactive elements.');
});

const blogs = [
 {
  id: 1,
  title: "How I Build Responsive Websites",
  image: "assets/images/article-2.webp",
  content: `
  <p>Responsive web design is a fundamental requirement in modern web development. Users access websites from a wide range of devices, and a website must adapt seamlessly to different screen sizes and resolutions.</p>

  <h2>Mobile-First Thinking</h2>
  <p>I start every project by designing for mobile screens first. This approach helps prioritize essential content and ensures better performance on smaller devices.</p>

  <h2>Flexible Layout Systems</h2>
  <p>Modern layout techniques such as CSS Flexbox and Grid allow layouts to adapt naturally. These tools help build clean and scalable designs without relying on outdated methods.</p>

  <h2>Responsive Units and Typography</h2>
  <p>Using relative units like percentages, rem, and viewport units ensures that spacing and typography scale correctly across different devices.</p>

  <h2>Media Queries for Enhancements</h2>
  <p>Media queries are used to enhance layouts on larger screens while maintaining a strong mobile experience. This ensures consistency across breakpoints.</p>

  <h2>Optimized Images and Performance</h2>
  <p>Images are optimized for performance using proper sizing and modern formats. This improves loading speed without sacrificing visual quality.</p>

  <h2>Testing and Refinement</h2>
  <p>Before final delivery, I test websites across multiple browsers and real devices to ensure a smooth and consistent user experience.</p>

  <h2>Conclusion</h2>
  <p>By following a structured and mobile-focused workflow, I build responsive websites that are fast, accessible, and visually consistent across all devices.</p>
  `
},
  {
  id: 2,
  title: "CSS Tricks Every Developer Should Know",
  image: "assets/images/article-1.webp",
  content: `
  <p>CSS is far more powerful than many developers realize. Beyond basic colors and layouts, modern CSS allows you to create professional, interactive, and responsive user interfaces without relying heavily on JavaScript.</p>

  <h2>1. Use CSS Variables</h2>
  <p>CSS variables make your code more maintainable and scalable. They allow you to define values once and reuse them throughout your stylesheet, making design updates fast and consistent.</p>

  <h2>2. Master Flexbox and Grid</h2>
  <p>Flexbox and CSS Grid are essential layout tools. Flexbox is perfect for one-dimensional layouts, while Grid is ideal for complex two-dimensional layouts. Together, they replace outdated layout techniques.</p>

  <h2>3. Smooth Transitions and Animations</h2>
  <p>Transitions and keyframe animations add life to your UI. Small hover effects, smooth button animations, and subtle card movements significantly improve user experience.</p>

  <h2>4. Responsive Design Techniques</h2>
  <p>Media queries, fluid typography, and flexible images ensure your website looks great on all devices. A mobile-first approach is now a standard best practice.</p>

  <h2>5. Use Modern Selectors</h2>
  <p>Selectors like :is(), :where(), and :has() make CSS more powerful and reduce repetition. These modern tools help write cleaner and more readable stylesheets.</p>

  <h2>Conclusion</h2>
  <p>Mastering these CSS tricks will elevate your frontend skills and help you build professional-quality websites. Clean CSS not only improves visuals but also performance and maintainability.</p>
  `
}
,
{
  id: 3,
  title: "How to Validate Forms with Javascript",
  image: "assets/images/article-3.webp",
  content: `
  <p>Form validation is an essential part of modern web applications. It ensures that users provide correct and meaningful data while improving overall user experience.</p>

  <h2>Why Form Validation Matters</h2>
  <p>Proper validation prevents invalid data from being submitted and reduces server-side errors. It also guides users by providing immediate feedback, making forms easier to use.</p>

  <h2>Client-Side Validation with JavaScript</h2>
  <p>JavaScript allows real-time validation before the form is submitted. This approach improves usability by catching errors instantly without reloading the page.</p>

  <h2>Validating Required Fields</h2>
  <p>Checking for empty fields is the first step in validation. JavaScript helps ensure that required inputs such as name, email, and message are not left blank.</p>

  <h2>Email and Input Format Checks</h2>
  <p>Email format validation ensures that users enter a valid email address. Simple pattern checks help maintain clean and usable data.</p>

  <h2>Displaying Clear Error Messages</h2>
  <p>Clear and readable error messages help users understand what went wrong. Highlighting errors near the input fields improves clarity and form completion rates.</p>

  <h2>Balancing Client and Server Validation</h2>
  <p>While client-side validation improves user experience, server-side validation is still necessary for security. Both should work together for reliable applications.</p>

  <h2>Conclusion</h2>
  <p>JavaScript form validation improves usability, reduces errors, and creates a smoother interaction for users. Well-validated forms are a key part of professional web development.</p>
  `
},
{
  id: 4,
  title: "Git & GitHub for Beginners",
  image: "assets/images/article-4.webp",
  content: `
  <p>Version control is a fundamental skill for modern developers. Git and GitHub help track changes, manage code history, and collaborate efficiently with other developers.</p>

  <h2>What Is Git?</h2>
  <p>Git is a distributed version control system that allows developers to track changes in their code. It helps manage different versions of a project without losing previous work.</p>

  <h2>Understanding GitHub</h2>
  <p>GitHub is a platform that hosts Git repositories online. It enables collaboration, code sharing, and project management through issues, pull requests, and repositories.</p>

  <h2>Why Version Control Is Important</h2>
  <p>Version control protects your code from accidental loss and allows you to experiment safely. It also makes teamwork easier by keeping everyone in sync.</p>

  <h2>Basic Git Workflow</h2>
  <p>A typical workflow involves creating a repository, making changes, committing them, and pushing updates to GitHub. This structured process keeps projects organized.</p>

  <h2>Collaboration and Pull Requests</h2>
  <p>GitHub allows developers to collaborate using branches and pull requests. This helps review code changes before merging them into the main project.</p>

  <h2>Conclusion</h2>
  <p>Learning Git and GitHub is essential for every developer. They improve collaboration, protect your work, and help you build professional development workflows.</p>
  `
},
{
  id: 5,
  title: "My Portfolio Design Process",
  image: "assets/images/article-5.webp",
  content: `
  <p>A portfolio is more than a collection of projects. It represents your skills, thinking process, and attention to detail. A well-designed portfolio helps create a strong first impression.</p>

  <h2>Understanding the Purpose</h2>
  <p>Before designing my portfolio, I clearly define its purpose. Whether it is for job applications or freelance clients, the structure and content must align with the target audience.</p>

  <h2>Project Selection</h2>
  <p>I carefully choose projects that demonstrate real problem-solving skills. Quality matters more than quantity, so I focus on showcasing meaningful work.</p>

  <h2>Clean and Simple Layout</h2>
  <p>I prefer clean layouts that highlight content without distractions. Simple design improves readability and ensures that projects remain the main focus.</p>

  <h2>Consistency in Design</h2>
  <p>Consistent colors, typography, and spacing create a professional look. Consistency helps build visual harmony across the entire portfolio.</p>

  <h2>Performance and Responsiveness</h2>
  <p>Fast loading speed and responsive design are essential. I ensure that my portfolio performs well on all devices and screen sizes.</p>

  <h2>Conclusion</h2>
  <p>A strong portfolio is clear, focused, and user-friendly. By following a structured design process, I create portfolios that effectively communicate skills and professionalism.</p>
  `
},
{
  id: 6,

  title: "Avoid These Web Mistakes",
  image: "assets/images/article-6.webp",
  content: `
  <p>Web development requires attention to detail and a strong understanding of fundamentals. Many common mistakes can slow progress and affect the quality of projects, especially for beginners.</p>

  <h2>Skipping the Fundamentals</h2>
  <p>Rushing into advanced frameworks without understanding HTML, CSS, and JavaScript often leads to confusion. Strong fundamentals make learning new tools much easier.</p>

  <h2>Ignoring Responsive Design</h2>
  <p>Designing only for desktop screens results in poor mobile experiences. Responsive design ensures that websites work smoothly across all devices.</p>

  <h2>Messy and Unorganized Code</h2>
  <p>Unstructured code is hard to maintain and debug. Writing clean, readable code improves collaboration and long-term project quality.</p>

  <h2>Overusing Libraries</h2>
  <p>Using too many libraries can increase complexity and slow performance. Understanding native JavaScript and CSS often provides better control and efficiency.</p>

  <h2>Not Testing Properly</h2>
  <p>Skipping testing leads to unexpected bugs. Testing on different browsers and devices helps catch issues early.</p>

  <h2>Conclusion</h2>
  <p>Avoiding these common mistakes helps developers grow faster and build more reliable projects. Consistent practice and attention to detail lead to professional-quality work.</p>
  `
}

];

const grid = document.getElementById("blogGrid");
if (grid) {
  blogs.forEach(blog => {
    grid.innerHTML += `
      <article class="blog-card">
        <img src="${blog.image}"  alt="Article Image"> 
        <div class="blog-content">
          <h3>${blog.title}</h3>
          <a href="blog.html?id=${blog.id}" class="btn text-white">Read More →</a>
        </div>
      </article>
    `;
  });
}

const single = document.getElementById("singleBlog");
if (single) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const blog = blogs.find(b => b.id == id);

  single.innerHTML = `
    <img src="${blog.image}" alt="Article Image">
    <h1>${blog.title}</h1>
    <p>${blog.content}</p>
    <a href="index.html" class="btn text-white text-center d-flex justify-content-center">← Back to Blogs</a>
  `;
}


document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  clearErrors();

  if (name.value.trim().length < 3) {
    showError(name, "Name kam az kam 3 letters ka ho");
    valid = false;
  }

  if (email.value.trim() === "") {
    showError(email, "Email required hai");
    valid = false;
  }

  if (message.value.trim().length < 10) {
    showError(message, "Message kam az kam 10 characters ka ho");
    valid = false;
  }

  if (valid) {
    alert("Form submitted successfully 👍");
    this.reset();
  }
});

function showError(input, message) {
  input.nextElementSibling.innerText = message;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(el => el.innerText = "");
}
