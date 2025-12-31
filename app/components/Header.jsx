import React from "react";

export default function Header() {
  return (
    <header className="tw-header">
      <h1 className="tw-logo">Home</h1>
      <div className="tw-search">
        <input placeholder="Search Twitter" />
      </div>
    </header>
  );
}
