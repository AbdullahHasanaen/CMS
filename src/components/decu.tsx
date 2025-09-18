import React from "react";

const stepsToPublish = [
    "Write your program and test it thoroughly.",
    "Create a README file with usage instructions.",
    "Choose a platform (npm, GitHub, PyPI, etc.) to publish.",
    "Set up your project configuration (e.g., package.json for npm).",
    "Run the publish command (e.g., npm publish).",
    "Share your published program with others.",
];

const Navbar: React.FC = () => (
    <nav style={{ padding: "1rem", background: "#eee", marginBottom: "2rem" }}>
        <a href="#home" style={{ marginRight: "1rem" }}>Home</a>
        <a href="#publish" style={{ marginRight: "1rem" }}>How to Publish</a>
        <a href="#docs">Docs</a>
    </nav>
);

const Decu: React.FC = () => (
    <div>
        <Navbar />
        <main style={{ padding: "2rem" }}>
            <h1>Project Documentation</h1>
            <p>
                Welcome! This page provides comprehensive information about the project's structure, components, and usage guidelines.
            </p>
            <section id="publish">
                <h2>How to Publish a Program</h2>
                <ol>
                    {stepsToPublish.map((step, idx) => (
                        <li key={idx}>{step}</li>
                    ))}
                </ol>
            </section>
            <section id="docs">
                <h2>Component Documentation</h2>
                <p>
                    Refer to individual component documentation for detailed API references.
                </p>
            </section>
        </main>
    </div>
);

export default Decu;