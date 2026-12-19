import { motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    title: "Cinematic Storytelling",
    category: "YouTube Editing",
    thumbnail: "/thumbnails/project-1.jpg",
    video:
      "https://res.cloudinary.com/vtqjiruv/video/upload/v1795175991/project-1.mp4",
  },
  {
    title: "High Retention Edit",
    category: "Short Form Content",
    thumbnail: "/thumbnails/project-2.jpg",
    video:
      "https://res.cloudinary.com/vtqjiruv/video/upload/v1795175936/project-2_1.mp4",
  },
  {
    title: "Motion Design",
    category: "Motion Graphics",
    thumbnail: "/thumbnails/project-3.jpg",
    video:
      "https://res.cloudinary.com/vtqjiruv/video/upload/v1795175992/project-3.mp4",
  },
  {
    title: "Culinary Reel",
    category: "Food & Restaurant Content",
    thumbnail: "/thumbnails/project-4.png",
    video:
      "https://res.cloudinary.com/vtqjiruv/video/upload/v1797664545/s-2-finalmp4.mp4",
  },
];

const Work = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  return (
    <section id="work" className="work-section">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <p>SELECTED WORK</p>
        <h2>
          Edits That <span>Hold Attention.</span>
        </h2>
        <div className="heading-line" />
      </motion.div>

      <div className="work-grid">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={project.title}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
            whileHover={{ y: -10 }}
          >
            <div
              className="project-video"
              onClick={() => setSelectedVideo(project.video)}
            >
              <img
                src={project.thumbnail}
                alt={project.title}
              />

              <div className="project-overlay">
                <div className="project-play">
                  <Play size={22} fill="currentColor" />
                </div>
              </div>
            </div>

            <div className="project-info">
              <p>{project.category}</p>
              <h3>{project.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
      {selectedVideo && (
        <div className="video-modal" onClick={() => setSelectedVideo(null)}>
          <div className="video-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              onClick={() => setSelectedVideo(null)}
            >
              <X size={28} />
            </button>

            <video src={selectedVideo} controls autoPlay playsInline />
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
