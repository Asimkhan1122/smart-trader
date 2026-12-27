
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
            Master Dimensional Trading - Our exclusive inventiin for every makret: Crypto, binary and forex.
          </p>
          <p className="description">
            Join Us for interactive learning- Real trades , live feedback and market insights
          </p>
          <a
            href="https://wa.me/923085909450"
            className="whatsapp-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join WhatsApp
          </a>

          {/* <button className="whatsapp-btn">Join WhatsApp</button> */}

   <a
  href="https://t.me/Dasimkhan"
  className="telegram-btn"
  target="_blank"
  rel="noopener noreferrer"
>
  Join Telegram
</a>
     </div>
      </div>
    </main>
  );
}