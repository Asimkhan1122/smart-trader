"use client";

export default function TelegramButton() {
  const handleTelegram = () => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(
      navigator.userAgent
    );

    if (isMobile) {
      window.location.href = "tg://resolve?domain=Dasimkhan";

      setTimeout(() => {
        window.location.href = "https://t.me/Dasimkhan";
      }, 1000);
    } else {
      window.open(
        "https://t.me/Dasimkhan",
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  return (
    <button
      className="telegram-btn"
      onClick={handleTelegram}
    >
      Join Telegram
    </button>
  );
}