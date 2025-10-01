export default function Home() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui', maxWidth: '800px', margin: '0 auto' }}>
      <h1>🎯 GitHub-Backed E2B Test</h1>
      <p>This prototype demonstrates the full architecture:</p>
      <ul>
        <li>✅ Claude Agent SDK generated the code</li>
        <li>✅ Code pushed to GitHub repository</li>
        <li>✅ E2B cloned from GitHub</li>
        <li>✅ Running live in E2B sandbox</li>
      </ul>
      <p><strong>Key benefit:</strong> Agent can iterate on this code by cloning the repo!</p>
    </div>
  );
}
