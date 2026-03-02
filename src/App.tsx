import OrbitalCarousel from "./components/OrbitalCarousel/OrbitalCarousel";
import "./App.css";

const profiles = [
  {
    id: 1,
    name: "Daneyal Ahmad",
    image:
      "https://almablog-media.s3.ap-south-1.amazonaws.com/Daneyal_Ahmad_df94ed7838.webp",
    statement:
      "One of the key factors in completing this milestone was following AlmaBetter's structured learning path. The hands-on projects, mentorship sessions, and real-world challenges helped me apply concepts effectively and stay on track.",
    quoteAuthor: "Software Engineer at Inspiron Labs",
    x: -247.27,
    y: -80.34,
  },
  {
    id: 2,
    name: "Divya Kumari",
    image:
      "https://almablog-media.s3.ap-south-1.amazonaws.com/2_fa1c0f81da_e153449992.webp",
    statement:
      "AlmaBetter provided a structured learning experience with practical projects and great mentorship. It helped me gain confidence in data analytics and machine learning. Thank you for the support!",
    quoteAuthor: "Data Scientist at IndiaLends",
    x: -105.75,
    y: -237.52,
  },
  {
    id: 3,
    name: "Shouvik Saha",
    image:
      "https://almablog-media.s3.ap-south-1.amazonaws.com/Shouvik_Saha_e812bafe88.webp",
    statement:
      "AlmaBetter has been the turning point in my career, and I am truly grateful to have been a part of this journey.",
    quoteAuthor: "Engineer Trainee at UPL",
    x: 105.75,
    y: -237.52,
  },
  {
    id: 4,
    name: "Vivek Mishra",
    image:
      "https://almablog-media.s3.ap-south-1.amazonaws.com/Vivek_Mishra_0c810b16fb.webp",
    statement:
      "My journey with AlmaBetter has been incredibly transformative. The platform's structured curriculum, hands-on projects, and personalized mentorship helped me master data science and machine learning.",
    quoteAuthor: "Associate AI Engineer at Ylogx Private Limited",
    x: 247.27,
    y: -80.34,
  },
  {
    id: 5,
    name: "Aditya Sharma",
    image:
      "https://almablog-media.s3.ap-south-1.amazonaws.com/aditya_3b276a717b.png",
    statement:
      "Thank you so much for giving me the opportunity to grow and develop in this field. Your support and encouragement have been invaluable in helping me enhance my skills and gain new knowledge",
    quoteAuthor: "Data Scientist at leobrix",
    x: -180.7,
    y: -58.71,
  },
  {
    id: 6,
    name: "Kamya Malhotra",
    image:
      "https://almablog-media.s3.ap-south-1.amazonaws.com/Kamya_1fa8c3930c_fa0f28f7a4.webp",
    statement:
      "AlmaBetter’s curriculum is the best curriculum available online. AlmaBetter’s program is engaging, comprehensive, and student-centered. If you’re serious about accelerating your tech career, you cannot ask for a better platform than AlmaBetter.",
    quoteAuthor: "Statistical Programmer at Novartis",
    x: 180.7,
    y: -58.71,
  },
];

function App() {
  return (
    <div className="App">
      <OrbitalCarousel items={profiles} />
    </div>
  );
}

export default App;
