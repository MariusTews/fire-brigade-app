<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->

<a name="readme-top"></a>

<!--
*** Thanks for checking out the Best-README-Template. If you have a suggestion
*** that would make this better, please fork the repo and create a pull request
*** or simply open an issue with the tag "enhancement".
*** Don't forget to give the project a star!
*** Thanks again! Now go create something AMAZING! :D
-->

<!-- PROJECT SHIELDS -->
<!--
*** I'm using markdown "reference style" links for readability.
*** Reference links are enclosed in brackets [ ] instead of parentheses ( ).
*** See the bottom of this document for the declaration of the reference variables
*** for contributors-url, forks-url, etc. This is an optional, concise syntax you may use.
*** https://www.markdownguide.org/basic-syntax/#reference-style-links
-->

<!--
*** [![Contributors][contributors-shield]][contributors-url]
*** [![Forks][forks-shield]][forks-url]
*** [![Stargazers][stars-shield]][stars-url]
*** [![Issues][issues-shield]][issues-url]
-->

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/jannis1607/fire_brigade_web_project">
    <img src="./fire-brigade-frontend/src/assets/img/logo.png" alt="Logo" width="80" height="80">
  </a>

  <h3 align="center">Feuerwehr Dashboard</h3>
  <h4 align="center">Webproject University of Kassel</h4>

  <p align="center">
    An awesome web based dashboard tool for all modern fire brigades
    <!-- <br /> -->
    <!-- <a href="https://github.com/othneildrew/Best-README-Template"><strong>Explore the docs »</strong></a> -->
    <!-- <br /> -->
    <br />
    <a href="https://feuerwehr-dashboard.vercel.app/"><strong>View the Dashboard</strong></a>
    <!-- · -->
    <!-- <a href="https://github.com/othneildrew/Best-README-Template/issues">Report Bug</a> -->
    <!-- · -->
    <!-- <a href="https://github.com/othneildrew/Best-README-Template/issues">Request Feature</a> -->
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
        <li><a href="#documentation">Documentation</a></li>
      </ul>
    </li>
    <!-- <li><a href="#roadmap">Roadmap</a></li> -->
    <!-- <li><a href="#contributing">Contributing</a></li> -->
    <!-- <li><a href="#license">License</a></li> -->
    <!-- <li><a href="#contact">Contact</a></li> -->
    <!-- <li><a href="#acknowledgments">Acknowledgments</a></li> -->
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## About The Project

[![Product Name Screen Shot][product-screenshot]](https://feuerwehr-dashboard.vercel.app/)

This is a student project of 2 students of University of Kassel. The main focus was to create a server based web application called "Feuerwehr Dashboard" ("Firebrigade Dashboard") with several functions which could be useful in a real world firebrigade. These are functions like a general overview page of the firebrigade with statistics, lists of personal tasks, lists of current deployments, user statistics and so on. Furthermore there are also detailed pages for information like date, time and description of a deployment, general firebrigade information, user details and more. Also a chat for the members of the firebrigade, a calendar and a task board are part of the application, amongst other functionalities.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

These are the main tools we used to build our project:

- [![Angular][Angular.io]][Angular-url]
- [![Nest][Nest.js]][Nest-url]
- [![Vercel][Vercel.com]][Vercel-url]
- [![Cyclic][Cyclic.sh]][Cyclic-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->

## Getting Started

For a web view simply open <a href="https://feuerwehr-dashboard.vercel.app/">feuerwehr-dashboard.vercel.app</a>.
If you want to launch the application in local mode, please follow the instructions below.

### Prerequisites

These are the prerequisites which need to be installed first:

- Node.js (<a href="https://nodejs.org/en/download">https://nodejs.org/en/download</a>)
- MySQL Server (<a href="https://dev.mysql.com/downloads/installer/">https://dev.mysql.com/downloads/installer/</a>). Choose the "Server-only" option and leave all settings as default when installing.
  When asked to define a password, use "root" as password.

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/jannis1607/fire_brigade_web_project.git
   ```
2. Install NPM packages in "fire-brigade-frontend" and "fire-brigade-backend" directory:
   ```sh
   npm install
   ```
3. Open MySQL Command Line Client (installed automatically with the server) and enter "root" as password. Use the following command to initialize the database:
   ```sh
   create database firebrigade;
   ```
4. Run the Frontend application with the following command in the "fire-brigade-frontend" directory:
    ```sh
    npm start
    ```
5. Run the Backend application with the following command in the "fire-brigade-backend" directory:
    ```sh
    npm start
    ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Documentation

The documentation can be generated using CompoDoc (<a href="https://compodoc.app/">https://compodoc.app/</a>).
To generate it, simply run the following commands in the "fire-brigade-frontend" or "fire-brigade-backend" directory:

```sh
npm install -g @compodoc/compodoc
compodoc -p tsconfig.doc.json -s
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE EXAMPLES

## Usage

Use this space to show useful examples of how a project can be used. Additional screenshots, code examples and demos work well in this space. You may also link to more resources.

_For more examples, please refer to the [Documentation](https://example.com)_

<p align="right">(<a href="#readme-top">back to top</a>)</p>
-->

<!-- ROADMAP -->

<!-- ## Roadmap

- [x] Add Changelog
- [x] Add back to top links
- [ ] Add Additional Templates w/ Examples
- [ ] Add "components" document to easily copy & paste sections of the readme
- [ ] Multi-language Support
  - [ ] Chinese
  - [ ] Spanish

See the [open issues](https://github.com/othneildrew/Best-README-Template/issues) for a full list of proposed features (and known issues).

<p align="right">(<a href="#readme-top">back to top</a>)</p> -->

<!-- CONTRIBUTING -->

<!-- ## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".
Don't forget to give the project a star! Thanks again!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request -->

<!-- <p align="right">(<a href="#readme-top">back to top</a>)</p> -->

<!-- LICENSE -->

<!-- ## License

Distributed under the MIT License. See `LICENSE.txt` for more information. -->

<!-- <p align="right">(<a href="#readme-top">back to top</a>)</p> -->

<!-- CONTACT -->

<!-- ## Contact

Your Name - [@your_twitter](https://twitter.com/your_username) - email@example.com

Project Link: [https://github.com/your_username/repo_name](https://github.com/your_username/repo_name)

<p align="right">(<a href="#readme-top">back to top</a>)</p> -->

<!-- ACKNOWLEDGMENTS -->

<!-- ## Acknowledgments

Use this space to list resources you find helpful and would like to give credit to. I've included a few of my favorites to kick things off!

- [Choose an Open Source License](https://choosealicense.com)
- [GitHub Emoji Cheat Sheet](https://www.webpagefx.com/tools/emoji-cheat-sheet)
- [Malven's Flexbox Cheatsheet](https://flexbox.malven.co/)
- [Malven's Grid Cheatsheet](https://grid.malven.co/)
- [Img Shields](https://shields.io)
- [GitHub Pages](https://pages.github.com)
- [Font Awesome](https://fontawesome.com)
- [React Icons](https://react-icons.github.io/react-icons/search)

<p align="right">(<a href="#readme-top">back to top</a>)</p> -->

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[contributors-shield]: https://img.shields.io/github/contributors/jannis1607/fire_brigade_web_project.svg?style=for-the-badge
[contributors-url]: https://github.com/jannis1607/fire_brigade_web_project/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/jannis1607/fire_brigade_web_project.svg?style=for-the-badge
[forks-url]: https://github.com/jannis1607/fire_brigade_web_project/network/members
[stars-shield]: https://img.shields.io/github/stars/jannis1607/fire_brigade_web_project.svg?style=for-the-badge
[stars-url]: https://github.com/jannis1607/fire_brigade_web_project/stargazers
[issues-shield]: https://img.shields.io/github/issues/jannis1607/fire_brigade_web_project.svg?style=for-the-badge
[issues-url]: https://github.com/jannis1607/fire_brigade_web_project/issues
[license-shield]: https://img.shields.io/github/license/jannis1607/fire_brigade_web_project.svg?style=for-the-badge
[license-url]: https://github.com/jannis1607/fire_brigade_web_project/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/linkedin_username
[product-screenshot]: ./fire-brigade-frontend/src/assets/img/app-screenshot.png
[Nest.js]: https://img.shields.io/badge/nest.js-000000?style=for-the-badge&logo=nestdotjs&logoColor=white
[Nest-url]: https://nestjs.org/
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[Vue.js]: https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D
[Vue-url]: https://vuejs.org/
[Angular.io]: https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white
[Angular-url]: https://angular.io/
[Svelte.dev]: https://img.shields.io/badge/Svelte-4A4A55?style=for-the-badge&logo=svelte&logoColor=FF3E00
[Svelte-url]: https://svelte.dev/
[Laravel.com]: https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white
[Laravel-url]: https://laravel.com
[Bootstrap.com]: https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white
[Bootstrap-url]: https://getbootstrap.com
[JQuery.com]: https://img.shields.io/badge/jQuery-0769AD?style=for-the-badge&logo=jquery&logoColor=white
[JQuery-url]: https://jquery.com
[Firebase.com]: https://img.shields.io/badge/Firebase-F9CC36?style=for-the-badge&logo=firebase&logoColor=white
[Firebase-Url]: https://firebase.google.com/
[Vercel.com]: https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white
[Vercel-Url]: https://vercel.com/
[Cyclic.sh]: https://img.shields.io/badge/Cyclic-000000?style=for-the-badge&logo=cyclic&logoColor=white
[Cyclic-Url]: https://cyclic.sh/
