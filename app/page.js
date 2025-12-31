import Sidebar from "./components/Sidebar";
import TweetCard from "./components/TweetCard";
import RightPanel from "./components/RightPanel";

export default function Home() {
  return (
    <div className="container">
      <Sidebar />
      <main className="main">
        <div className="header">
          <h3>Home</h3>
        </div>
        <section className="compose">
          <div className="compose-avatar"></div>
          <textarea placeholder="What's happening?!"></textarea>
        </section>
        <section className="feed">
          <TweetCard name="Atul" handle="@atulk29" text="Just launched my new project. Excited to see what people think!" />
          <TweetCard name="Harjeet" handle="@harjeetvs4" text="React + Next.js is such a great combo. Building is so fun these days." />
          <TweetCard name="Rajesh" handle="@rajeshgr" text="Coffee is the best invention. Change my mind." />
          <TweetCard name="Ashith" handle="@ashithtv" text="Finally finished that feature. Time to celebrate! " />
        </section>
      </main>
      <RightPanel />
    </div>
  );
}
