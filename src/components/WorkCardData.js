import pro1 from "../assets/personalWeb.png";
import pro2 from "../assets/memoriesProject.png";
import pro3 from "../assets/catIdProject.png";

const ProjectCardData = [
  {
    imgsrc: pro1,
    title: "Personal Web Design",
    text: "This personal portfolio website introduces Shane Liu and highlights his technical background. It showcases his experience in Java, Spring Boot, React, and distributed systems, as well as key projects and career aspirations.",
    view: "https://lusanjj.github.io/shaneliu/",
    source: "https://github.com/lusanjj/xinliu",
  },
  {
    imgsrc: pro2,
    title: "Memory App",
    text: "A full-stack social media application inspired by Xiaohongshu, where users can create posts, leave comments, like content, and interact with others. The app includes secure authentication and authorization with JWT for user login and registration.",
    view: "https://europeangoldfinch.netlify.app/",
    source: "https://github.com/lusanjj/memoryApp",
  },
  {
    imgsrc: pro3,
    title: "Animal Identification Website",
    text: "An animal identification website that has images of animals and breed information. Also allows users to connect with the owner if the animal is lost. ",
    view: "https://yinyuanbao.netlify.app/",
    source: "https://github.com/lusanjj/petId",
  },
];

export default ProjectCardData;
