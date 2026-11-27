---
layout: home

hero:
  name: Hiba Studio
  text: Creativity Meets Digital Design
  tagline: Photography, content creation, web design and digital experiences.

  image:
    src: /images/hero.png
    alt: Hiba Studio Creative Workspace

  actions:
    - theme: brand
      text: Explore My Work
      link: /projects
    - theme: alt
      text: About Me
      link: /about

features:
  - icon: 📸
    title: Photography
    details: Capturing meaningful moments and creating visual stories.
    link: /photography

  - icon: 💻
    title: Web Design
    details: Designing modern, responsive and user-friendly websites.
    link: /projects

  - icon: 🎬
    title: Content Creation
    details: Creating engaging digital content for brands and businesses.
    link: /photography
---

## Photography & Lifestyle

Explore creative visual concepts inspired by everyday moments.

<div class="portfolio-gallery">

![Coffee Photography](/images/coffee.png)

![Lifestyle Photography](/images/lifestyle.png)

</div>

## Featured Projects

Discover my projects in web development, branding and UX/UI design.

### Loopstudios — Web Development

![Loopstudios](/images/loopstudios.png)

### PetLab — Branding & Marketing

![PetLab](/images/petlab.png)

### Appetite — UX/UI Design

![Appetite](/images/appetite.png)

*Portfolio images are AI-generated concept illustrations.*

<style>
.portfolio-gallery {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.vp-doc img {
  width: 100%;
  border-radius: 16px;
  margin: 15px 0;
  object-fit: cover;
}

.VPHero .image-src {
  max-width: 100%;
  max-height: 350px;
  border-radius: 20px;
  object-fit: cover;
}

@media (max-width: 768px) {
  .portfolio-gallery {
    grid-template-columns: 1fr;
  }
}
</style>