 import { useState } from "react";
import axios from "axios";
import "./index.css";

function App() {
  const [question, setQuestion] = useState("");
  const [sql, setSql] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const askQuestion = async () => {
    if (!question.trim()) {
      setError("Please enter a question.");
      return;
    }

    setLoading(true);
    setError("");
    setSql("");
    setResults([]);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/ask",
        {
          question: question,
        }
      );

      console.log("Backend response:", response.data);

      if (response.data.success === false) {
        setError(response.data.error || "Query failed.");
        return;
      }

      setSql(response.data.sql || "");
      setResults(response.data.data || []);
    } catch (err) {
      console.error("API Error:", err);

      if (err.response) {
        setError(
          err.response.data?.detail ||
            err.response.data?.error ||
            `Backend error: ${err.response.status}`
        );
      } else if (err.request) {
        setError(
          "Unable to connect to the backend. Please make sure FastAPI is running."
        );
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  const exampleQueries = [
    "Show Engineering students with GPA above 3.5",
    "Find students from India",
    "Count students in the Engineering major",
    "Find the average GPA of Computer Science students",
  ];

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">⌬</div>

          <div>
            <h2>TextSQL</h2>
            <span>AI Analytics</span>
          </div>
        </div>

        <nav className="navigation">

          <div className="nav-section">
            <span className="nav-label">WORKSPACE</span>

            <div className="nav-item active">
              <span>▦</span>
              Dashboard
            </div>

            <div className="nav-item">
              <span>⌘</span>
              SQL Query
            </div>

            <div className="nav-item">
              <span>◷</span>
              Query History
            </div>
          </div>

          <div className="nav-section database-section">

            <span className="nav-label">DATABASE</span>

            <div className="database-card">

              <div className="database-icon">
                DB
              </div>

              <div>
                <strong>students</strong>
                <small>SQLite Database</small>
              </div>

              <span className="status-dot"></span>

            </div>

            <div className="database-info">
              <div>
                <span>Records</span>
                <strong>10,000</strong>
              </div>

              <div>
                <span>Columns</span>
                <strong>27</strong>
              </div>
            </div>

          </div>

        </nav>

        <div className="sidebar-bottom">

          <div className="connection">
            <span className="online-dot"></span>
            Backend Connected
          </div>

          <div className="profile">
            <div className="avatar">AI</div>

            <div>
              <strong>AI Workspace</strong>
              <small>Local Environment</small>
            </div>
          </div>

        </div>

      </aside>


      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOP BAR */}
        <header className="topbar">

          <div>
            <span className="breadcrumb">Workspace / Dashboard</span>
          </div>

          <div className="topbar-right">

            <div className="api-status">
              <span></span>
              API Connected
            </div>

            <div className="model-badge">
              Llama 3.3 70B
            </div>

          </div>

        </header>


        <div className="content">

          {/* HERO */}
          <section className="hero">

            <div>
              <span className="eyebrow">
                ✦ AI DATABASE ASSISTANT
              </span>

              <h1>
                Ask your database
                <br />
                <span>anything.</span>
              </h1>

              <p>
                Convert natural language into SQL queries using
                AI and explore your student database instantly.
              </p>
            </div>

            <div className="hero-visual">
              <div className="orb"></div>

              <div className="floating-card card-one">
                <span>AI</span>
                Natural Language
              </div>

              <div className="floating-card card-two">
                <span>SQL</span>
                Query Generated
              </div>
            </div>

          </section>


          {/* METRICS */}
          <section className="metrics">

            <div className="metric-card">
              <div className="metric-icon blue">DB</div>
              <div>
                <span>Total Records</span>
                <strong>10,000</strong>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon purple">▤</div>
              <div>
                <span>Database Columns</span>
                <strong>27</strong>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon green">✓</div>
              <div>
                <span>System Status</span>
                <strong>Operational</strong>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon orange">AI</div>
              <div>
                <span>AI Model</span>
                <strong>Llama 3.3</strong>
              </div>
            </div>

          </section>


          {/* QUERY SECTION */}
          <section className="query-card">

            <div className="section-heading">

              <div>
                <span className="section-number">01</span>

                <div>
                  <h2>Ask a question</h2>
                  <p>Describe what you want to find in natural language.</p>
                </div>
              </div>

              <span className="secure-badge">
                🔒 Read-only
              </span>

            </div>


            <div className="query-input-wrapper">

              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Example: Show all Engineering students with GPA above 3.5..."
              />

              <div className="input-footer">

                <span>
                  {question.length} characters
                </span>

                <button
                  className="generate-btn"
                  onClick={askQuestion}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Generating...
                    </>
                  ) : (
                    <>
                      Generate SQL
                      <span>→</span>
                    </>
                  )}
                </button>

              </div>

            </div>


            {/* EXAMPLES */}
            <div className="examples">

              <span>Try an example:</span>

              {exampleQueries.map((query, index) => (
                <button
                  key={index}
                  onClick={() => setQuestion(query)}
                >
                  {query}
                </button>
              ))}

            </div>

          </section>


          {/* ERROR */}
          {error && (
            <div className="error-box">
              <strong>Query Error</strong>
              <span>{error}</span>
            </div>
          )}


          {/* SQL RESULT */}
          <section className="result-card">

            <div className="result-header">

              <div className="result-title">

                <span className="section-number">02</span>

                <div>
                  <h2>Generated SQL</h2>
                  <p>SQL generated by the AI model.</p>
                </div>

              </div>

              {sql && (
                <span className="success-badge">
                  ✓ Valid Query
                </span>
              )}

            </div>


            <div className="sql-box">

              {sql ? (
                <>
                  <div className="sql-header">
                    <span>
                      <i></i>
                      SQL
                    </span>

                    <button
                      onClick={() =>
                        navigator.clipboard.writeText(sql)
                      }
                    >
                      Copy
                    </button>
                  </div>

                  <pre>{sql}</pre>
                </>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">⌘</div>
                  <strong>SQL query will appear here</strong>
                  <span>
                    Ask a question above to generate SQL.
                  </span>
                </div>
              )}

            </div>

          </section>


          {/* RESULTS */}
          <section className="result-card">

            <div className="result-header">

              <div className="result-title">

                <span className="section-number">03</span>

                <div>
                  <h2>Query Results</h2>
                  <p>Data returned from the students database.</p>
                </div>

              </div>

              {results.length > 0 && (
                <span className="records-badge">
                  {results.length} records
                </span>
              )}

            </div>


            <div className="table-wrapper">

              {results.length === 0 ? (

                <div className="empty-state results-empty">
                  <div className="empty-icon">▤</div>
                  <strong>No results to display</strong>
                  <span>
                    Run a query to see database results here.
                  </span>
                </div>

              ) : (

                <table>

                  <thead>
                    <tr>
                      {Object.keys(results[0]).map((column) => (
                        <th key={column}>
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>

                    {results.map((row, index) => (
                      <tr key={index}>

                        {Object.values(row).map(
                          (value, columnIndex) => (
                            <td key={columnIndex}>
                              {String(value)}
                            </td>
                          )
                        )}

                      </tr>
                    ))}

                  </tbody>

                </table>

              )}

            </div>

          </section>


          <footer>
            <span>TextSQL AI</span>
            <span>Natural Language → SQL → Data</span>
            <span>Powered by Llama 3.3</span>
          </footer>

        </div>

      </main>

    </div>
  );
}

export default App;