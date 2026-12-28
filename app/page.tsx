import TelegramButton from "@/components/TelegramButton";
export default function Home() {
  return (
    <main className="page">
      <div className="card">
        <div className="content">
          {/* <img
            src="/trader.png"
            alt="Smart Trader"
          /> */}
          <div className="profile-image">
            <img
              src="/trader.png"
              alt="Smart Trader"
            />

            <span className="online-dot"></span>
          </div>

          <h1>Smart Trader</h1>
          <p className="description">
            Learn, connect and grow with a community focused on market knowledge, analysis and financial education. Join us for discussions, learning resources and valuable insights.
           </p>
          
          <a
            href="https://wa.me/923085909450"
            className="whatsapp-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join WhatsApp
          </a>

          <TelegramButton />

          
        </div>
      </div>
    </main>
  );
}