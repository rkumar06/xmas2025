import './App.css'
import postcardImage from './assets/christmas.jpg'

function App() {
  return (
    <div className="page">
      <div className="postcard">
        {/* PHOTO SIDE */}
        <div
          className="postcard-photo"
          style={{ backgroundImage: `url(${postcardImage})` }}
        >
          {/* Christmas Lights */}
          <div className="lights-container">
            {Array.from({ length: 20 }).map((_, i) => {
              const angle = -90 + (i * 180) / 19; // same as before
              return (
                <div
                  key={i}
                  className="light"
                  style={{
                    transform: `rotate(${angle}deg) translateY(70px) rotate(${-angle}deg)`,
                  }}
                ></div>
              )
            })}
          </div>

          {/* Overlay text */}
          <div className="photo-overlay">
            <h1>Happy Holidays!</h1>
            <h2>2025 🎅🎄❄️🎁</h2>
          </div>
        </div>

        {/* MESSAGE SIDE */}
        <div className="postcard-message">
          <div className="stamp">🎅</div>

          <p className="message">
            Wishing you a happy holidays and a very happy new year! ✨ 
            This year brought new challenges, change, and excitment. 
            Riya (24) has joined an ML team @ Disney working on anomaly detection! 
            Caelin (23) has started with the National Design Studio on web development! 
            The two were briefly united in New York when Caelin moved over the summer from SF. 
            However, the new job briskly moved him to DC. But hey... What's better than NY to SF? NY to DC!
            Cheers to a year full of fun, friends, family, and Amtrak rides. Let us know what you are up to!
          </p>

          <p className="message">- Riya & Caelin</p>
        </div>
      </div>
    </div>
  )
}

export default App
