<script>
    import {onMount} from 'svelte';
    import {page} from '$app/stores';
    import "/src/css/variables.css";

    let email = "xxx@gmail.com";
    let current;

    let topNavbar;
    let bottomNavbar;
    let navbarLogo;

    const checkScroll = () => {
        if (window.scrollY > 50) {
            topNavbar.style.height = '50px';
            navbarLogo.classList.remove('pt-3', 'pb-3');
            navbarLogo.classList.add('pt-2', 'pb-2');
        } else {
            topNavbar.style.height = '100px';
            navbarLogo.classList.add('pt-3', 'pb-3');
            navbarLogo.classList.remove('pt-2', 'pb-2');
        }

        const offsetTopNavbar = topNavbar.offsetTop + topNavbar.offsetHeight;

        const hasPassedTopOfViewport = (elementId) => {
            const element = document.getElementById(elementId);
            if (element) {
                const rect = element.getBoundingClientRect();
                return rect.top < 0;
            }
            return false;
        };

        const hasPassedTop = hasPassedTopOfViewport('remove-topBar');
        if (hasPassedTop) {
            topNavbar.style.maxHeight = "0";
        } else {
            topNavbar.style.maxHeight = "100px";
        }
    };

    $: {
        page.subscribe(value => {
            const path = value.url.pathname;
            if (path === '/') current = 'homepage';
            else if (path === '/aboutme') current = 'portfolio';
            else if (path === '/services') current = 'services';
            else if (path === '/contact') current = 'contact';
            else current = ''; // fallback if none match
        });
    }

    onMount(() => {
        topNavbar = document.getElementById('topNavbar');
        bottomNavbar = document.getElementById('bottomNavbar');
        navbarLogo = document.getElementById('navbar-logo');

        window.addEventListener('scroll', checkScroll);

        return () => {
            window.removeEventListener('scroll', checkScroll);
        };
    });
</script>

<style lang="scss">
  .sticky-top {
    position: sticky;
    top: 0;
    z-index: 1020;
  }

  .top-navbar {
    transition: height 0.3s;
  }

  .navbar-toggler {
    border: none;
  }

  .bottom-navbar {
    height: var(--bottom-navbar-height);
    padding: 0;
    color: var(--color-text-nav-links);
    background: var(--color-bg-bottom-navbar);
  }

  .top-navbar {
    height: var(--top-navbar-height);
    padding: 0 var(--spacing-navbar-padding);
    transition: height var(--base-animation-duration) ease-in-out, max-height var(--base-animation-duration) ease-in-out;
    color: var(--color-text-nav-links);
    background-color: var(--color-bg-top-navbar);
  }

  .logo {
    max-height: 100%;
    padding-top: 0;
    padding-bottom: 0;
    opacity: .8;
    background-color: inherit;
    mix-blend-mode: difference;
  }

  .email {
    font-size: var(--font-paragraph-size);
    color: inherit;

    span {
      overflow: hidden;
      max-width: var(--email-text-max-size);
      white-space: nowrap;
      text-overflow: ellipsis;
    }
  }

  .email-icon {
    font-size: var(--font-size-email-icon);
  }

  .top-navbar + .bottom-navbar-temp {
    margin-top: 0;
  }

  @media (min-width: 992px) {
    .navbar {
      align-items: center;
      height: var(--bottom-navbar-height-colapsed);
    }

    .navbar-nav {
      align-items: center;
      margin-right: var(--spacing-navbar-padding);
      margin-left: var(--spacing-navbar-padding);
    }
  }

  @media (max-width: 992px) {
    .navbar-nav, .navbar-toggler {
      align-items: flex-start;
      width: 100%;
      margin-right: var(--spacing-navbar-padding);
      margin-left: var(--spacing-navbar-padding);
      padding: var(--spacing-between-mobile) 0;

      p, a, button, li, ul {
        padding-bottom: var(--spacing-between-links-mobile);

        &:last-child {
          padding-bottom: calc(var(--spacing-between-links-mobile) * 32.5%);
        }
      }
    }
  }
</style>

<header class="sticky-top">
    <div class="top-navbar" id="topNavbar">
        <div class="d-flex justify-content-between align-items-center h-100 px-3">
            <img alt="Logo" class="logo pt-3 pb-3" id="navbar-logo"
                 src="../img/brand/upscaler-logotext.light-2x-white.png">
            <div class="contact-info d-flex align-items-center">
                <a class="email d-flex align-items-center text-decoration-none" href="mailto:your_email@example.com">
                    <span>{email}</span>
                    <i class="email-icon fas fa-envelope ms-2"></i>
                </a>
            </div>
        </div>
    </div>
    <nav class="navbar navbar-expand-lg navbar-dark bottom-navbar" id="bottomNavbar">
        <div class="container-fluid">
            <button aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation"
                    class="navbar-toggler m-3 p-2"
                    data-bs-target="#navbarNav" data-bs-toggle="collapse" type="button">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <div class="navbar-nav">
                    <a class="nav-link {current === 'homepage' ? 'active' : ''}" href="/">Home</a>
                    <a class="nav-link {current === 'portfolio' ? 'active' : ''}" href="/aboutme">Portfolio</a>
                    <a class="nav-link {current === 'services' ? 'active' : ''}" href="#services">Services</a>
                    <a class="nav-link {current === 'contact' ? 'active' : ''}" href="#contact">Contact</a>
                </div>
            </div>
        </div>
    </nav>
</header>
