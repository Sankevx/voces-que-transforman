import React from "react";
import { Container } from "react-bootstrap";
import "../../styles/audioCategoryPage.css";

function AudioCategoryPage({ title, description }) {
  return (
    <div className="audio-category-fluid">
      <h1 className="audio-category-title">
        {title}
      </h1>

      <p className="audio-category-description">
        {description}
      </p>

      <p className="audio-category-coming">
        Audiolibros disponibles próximamente.
      </p>
    </div>
  );
}

export default AudioCategoryPage;