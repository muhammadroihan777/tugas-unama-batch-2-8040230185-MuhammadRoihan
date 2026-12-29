import React from "react";

// Class component sederhana untuk salam pembuka sesi belajar
class GreetingBanner extends React.Component {
  render() {
    const { title, subtitle, participant } = this.props;
    return (
      <header className="greeting-banner">
        <p className="greeting-eyebrow">UNAMA Batch 2 · React Dasar &amp; Lifecycle</p>
        <h1>{title}</h1>
        <p className="greeting-sub">
          Halo, {participant}! {subtitle}
        </p>
      </header>
    );
  }
}

export default GreetingBanner;
