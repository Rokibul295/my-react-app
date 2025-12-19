import Header from "../header.jsx";
import Footer from "../Footer.jsx";
import Food from "../Food.jsx";
import Card from "./card.jsx";
import Button from "./assets/Button.jsx";
import Student from "./assets/Student.jsx";
import UserGreeting from "./assets/userGreeting.jsx"; // ✔ Capitalized

function App() {
  return (
    <>
      <Header />

      <Food />
      <Card />

      <Student name="Raqibul" age={23} grade="A+" isStudent={true} />
      <Student name="Labonno" age={22} grade="A" isStudent={false} />
      <Student name="John" age={24} grade="B+" isStudent={true} />

      {/* ✅ Conditional Rendering */}
      <UserGreeting isLoggedIn={true} username="Raqibul" />

      <Footer />
      <Button />
    </>
  );
}

export default App;
