// Local preview of the footer in each theme and variant (`npm run dev`).
import SignatureFooter from "./components/SignatureFooter";

function App() {
  return (
    <main className="demo">
      <h1>ethan-components</h1>
      <p>Signature footer, default (follows the visitor's light or dark setting):</p>
      <SignatureFooter currentSite="ethanmerrill.com" />

      <p>Light:</p>
      <SignatureFooter theme="light" currentSite="pendulamood.com" />

      <p>Dark:</p>
      <SignatureFooter theme="dark" />

      <p>Compact, with custom colors:</p>
      <SignatureFooter variant="compact" backgroundColor="#020617" fontColor="white" accentColor="#38bdf8" />

      <p>Inherit (transparent, takes the page's text color):</p>
      <div style={{ background: "#14532d", color: "#ecfdf5" }}>
        <SignatureFooter theme="inherit" variant="compact" as="div" />
      </div>
    </main>
  );
}

export default App;
