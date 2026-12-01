
function Videos() {
  const videos = [
    "video1.mp4",
    "video2.mp4",
    // video3.mp4 हटाया गया
    "video4.mp4",
    "12.mp4",
    "13.mp4",
    "14.mp4",
    "15.mp4",
    "16.mp4",
    "17.mp4",
    "18.mp4",
    "19.mp4",
    "01 (5).mp4",
    // 01 (6).mp4 हटाया गया
    "01 (7).mp4",
    // 01 (8).mp4 हटाया गया
    "01 (9).mp4",
    "01 (10).mp4",
    "01 (11).mp4",
  ];

  return (
    <section className="videos">
      <h2>Our Videos</h2>

      <p className="video-subtitle">
        Watch our latest wedding and cinematic work
      </p>

      <div className="video-grid">
        {videos.map((video, index) => (
          <div className="video-card" key={video}>
            <video
              controls
              preload="metadata"
              src={`/videos/${video}`}
            >
              Your browser does not support video.
            </video>

            <h3>
              {index === 0
                ? "Wedding Cinematic"
                : index === 1
                ? "Pre Wedding Shoot"
                : `Video ${index + 1}`}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Videos;
