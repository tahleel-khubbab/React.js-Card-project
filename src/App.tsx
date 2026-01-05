import { useState } from "react";
import Card from "./Components/Card.tsx";
import Intro from "./Components/Intro";
const App = () => {
  const [showIntro, setShowIntro] = useState(true);

  const jobOpenings = [
    {
      brandLogo:
        "https://static.dezeen.com/uploads/2025/05/sq-google-g-logo-update_dezeen_2364_col_0.jpg",
      companyName: "Google",
      datePosted: "1 hour ago",
      post: "Frontend Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "45$/hour",
      location: "Karachi, Pakistan",
    },

    {
      brandLogo:
        "https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?semt=ais_hybrid&w=740&q=80",
      companyName: "Meta",
      datePosted: "2 days ago",
      post: "React Developer",
      tag1: "Remote",
      tag2: "Mid Level",
      pay: "50$/hour",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://www.pngplay.com/wp-content/uploads/3/Amazon-Logo-Transparent-PNG.png",
      companyName: "Amazon",
      datePosted: "3 days ago",
      post: "Cloud Support Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "40$/hour",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
      companyName: "Netflix",
      datePosted: "1 week ago",
      post: "Backend Node.js Engineer",
      tag1: "Contract",
      tag2: "Senior Level",
      pay: "70$/hour",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://static.vecteezy.com/system/resources/previews/027/127/473/non_2x/microsoft-logo-microsoft-icon-transparent-free-png.png",
      companyName: "Microsoft",
      datePosted: "10 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "55$/hour",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://www.logoai.com/uploads/articles/2024/03/05/17096195246566834.jpg",
      companyName: "Tesla",
      datePosted: "2 weeks ago",
      post: "AI Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "80$/hour",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://1000logos.net/wp-content/uploads/2017/02/Color-IBM-Logo.jpg",
      companyName: "IBM",
      datePosted: "3 weeks ago",
      post: "Data Analyst",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "30$/hour",
      location: "Karachi, Pakistan",
    },

    {
      brandLogo:
        "https://static.vecteezy.com/system/resources/previews/060/100/962/non_2x/white-adobe-logo-square-rounded-adobe-logo-adobe-logo-free-download-free-png.png",
      companyName: "Adobe",
      datePosted: "10 weeks ago",
      post: "UI/UX Designer",
      tag1: "Remote",
      tag2: "Mid Level",
      pay: "48$/hour",
      location: "Karachi, Pakistan",
    },
  ];

  if (showIntro) {
    return <Intro onEnter={() => setShowIntro(false)} />;
  }

  return (
    <div className="parent">
      {jobOpenings.map(function (elem) {
        return (
          <Card
            companyName={elem.companyName}
            postdate={elem.datePosted}
            post={elem.post}
            tag1={elem.tag1}
            tag2={elem.tag2}
            pay={elem.pay}
            brandLogo={elem.brandLogo}
          />
        );
      })}
    </div>
  );
};
export default App;
