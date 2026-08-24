import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import ScoreSquare from "./components/ScoreSquare";
import ProgressBar from "./components/progressBar";
import CriticalBox from "./components/CriticalBox";
import { FaWandMagicSparkles } from "react-icons/fa6";
import Editor from "@monaco-editor/react";
import { GoCodeReview } from "react-icons/go";
import { LuFileText } from "react-icons/lu";
import { BsStars } from "react-icons/bs";
import WarningCom from "./components/WarningCom";
import SecurityAudit from "./components/SecurityAudit";
import { main, explain, fix } from "./AI";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import MarkdownPreview from '@uiw/react-markdown-preview';
import {
  FaRegCheckCircle,
  FaRegLightbulb,
  FaRegTimesCircle,
} from "react-icons/fa";
import ClipLoader from "./components/ClipLoader";

const App = () => {
  const [isNoContent, setIsNoContent] = useState(true);
  const [screen, setScreen] = useState("noscreen");
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [theme, setTheme] = useState("dark");
  const [explainData, setExplainData] = useState("");
  const [data, setData] = useState();
  const [loading, setloading] = useState(false);

  function handleEditorWillMount(monaco) {
    monaco.editor.defineTheme("codeReviewTheme", {
      base: "vs-dark",
      inherit: true,

      rules: [
        // Keywords
        {
          token: "keyword",
          foreground: "8B7CFF",
        },

        // Function names
        {
          token: "entity.name.function",
          foreground: "2EE6A6",
          fontStyle: "bold",
        },

        // Variables
        {
          token: "identifier",
          foreground: "E6E6F0",
        },

        // Strings
        {
          token: "string",
          foreground: "FF9E7A",
        },

        // Numbers
        {
          token: "number",
          foreground: "FFB86C",
        },

        // Comments
        {
          token: "comment",
          foreground: "808080",
          fontStyle: "italic",
        },

        // Types
        {
          token: "type.identifier",
          foreground: "F6C177",
        },

        // Operators
        {
          token: "delimiter",
          foreground: "CFCFE6",
        },
      ],

      colors: {
        // MAIN BG
        "editor.background": "#09090F",

        // Text
        "editor.foreground": "#E6E6F0",

        // Cursor
        "editorCursor.foreground": "#8B7CFF",

        // Line highlight
        "editor.lineHighlightBackground": "#11111A",

        // Selection
        "editor.selectionBackground": "#7C6BFF22",

        // Line numbers
        "editorLineNumber.foreground": "#4A4A5C",
        "editorLineNumber.activeForeground": "#8B7CFF",

        // Gutter
        "editorGutter.background": "#09090F",

        // Indent guides
        "editorIndentGuide.background": "#1A1A26",

        // Minimap
        "minimap.background": "#09090F",

        // Suggestion widget
        "editorSuggestWidget.background": "#11111A",
        "editorSuggestWidget.border": "#1F1F2E",
        "editorSuggestWidget.selectedBackground": "#1A1A26",

        // Scrollbar
        "scrollbarSlider.background": "#1A1A26",
        "scrollbarSlider.hoverBackground": "#2A2A3D",

        // Bracket match
        "editorBracketMatch.background": "#1A1A26",
        "editorBracketMatch.border": "#8B7CFF",

        // Border
        "editorGroup.border": "#1A1A26",
      },
    });
  }
  const get_response = async () => {
    if (code === "") {
      toast.error("Please enter code to analyze.");
      return;
    }

    setloading(true);
    try {
      const res = await main(code, language);
      let parsed;
      try {
        parsed = JSON.parse(res);
      } catch {
        parsed = res;
      }

      if (parsed && parsed._fallback) {
        toast.warn("AI service unavailable — showing fallback results.");
      }

      const normalized = { ...(parsed || {}) };
      normalized.scoreBreakdown = parsed?.scoreBreakdown || parsed?.scorebreakdown || parsed?.score_breakdown || [];
      normalized.overallScore = parsed?.overallScore ?? parsed?.overallscore ?? parsed?.overall_score ?? 0;
      normalized.summary = parsed?.summary || parsed?.Summary || "";
      normalized.Critical = parsed?.Critical || parsed?.critical || parsed?.CRITICAL || [];
      normalized.Warning = parsed?.Warning || parsed?.warning || parsed?.Warnings || parsed?.warnings || [];
      normalized.SecurityAudit =
        parsed?.SecurityAudit ||
        parsed?.securityAudit ||
        parsed?.securityaudit ||
        parsed?.SECURITYAUDIT ||
        { metrics: [], issues: [] };
      normalized.compliancestandards =
        parsed?.compliancestandards ||
        parsed?.complianceStandards ||
        parsed?.compliance ||
        parsed?.ComplianceStandards ||
        [];

      setData(normalized);
      setIsNoContent(false);
      setScreen("analyze");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      toast.error(`Analysis failed: ${message}`);
    } finally {
      setloading(false);
    }
  };

  const explain_Data = async () => {
    try {
      if (code === "") {
        toast.error("Please enter code to explain.");
        return;
      }

      setloading(true);
      const res = await explain(code, language);
      setExplainData(typeof res === "string" ? res : "No explanation available.");
      setIsNoContent(false);
      setScreen("explain");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      setExplainData(`Unable to explain code right now.\n\n${message}`);
      setIsNoContent(false);
      setScreen("explain");
      toast.error(`Error explaining data: ${message}`);
    } finally {
      setloading(false);
    }
  };


  const fixCode = async () => {
    try {
      if (code === "") {
        toast.error("Please enter code to fix.");
        return;
      }

      setloading(true);
      const res = await fix(code, language);
      setCode(typeof res === "string" ? res : "");
      setIsNoContent(false);
      setScreen("fix");
      toast.success("Code fixed successfully!");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      toast.error(`Error fixing code: ${message}`);
    } finally {
      setloading(false);
    }
  };

  const buildReportText = () => {
    const criticalItems = (data?.Critical || []).map((item) => `- ${item?.title || item?.name || "Critical issue"}: ${item?.description || item?.detail || item?.message || "No details"}`).join("\n");
    const warningItems = (data?.Warning || []).map((item) => `- ${item?.title || item?.name || "Warning"}: ${item?.description || item?.detail || item?.message || "No details"}`).join("\n");

    return [
      "Review My Code Report",
      `Language: ${language}`,
      `Overall Score: ${data?.overallScore ?? "N/A"}`,
      "",
      "Summary",
      data?.summary || "No summary available.",
      "",
      "Critical Issues",
      criticalItems || "None",
      "",
      "Warnings",
      warningItems || "None",
    ].join("\n");
  };

  const handleCopyReport = async () => {
    const reportText = buildReportText();

    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(reportText);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = reportText;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      toast.success("Report copied to clipboard");
    } catch {
      toast.error("Unable to copy report");
    }
  };

  const handleDownloadCode = () => {
    if (!code) {
      toast.error("No code available to download.");
      return;
    }

    const extension = language === "python" ? "py" : language === "javascript" ? "js" : language === "typescript" ? "ts" : language === "html" ? "html" : language === "css" ? "css" : "txt";
    const fileName = `code-review.${extension}`;
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Code downloaded successfully");
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <Navbar
        onCopyReport={handleCopyReport}
        onDownloadCode={handleDownloadCode}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
      />
      <ToastContainer />
      <div className="container">
        <div className="left w-[50%] h-full overflow-auto ">
          <div className="left-header flex items-center justify-between h-[4rem] px-[10px]">
            <div className="">
              <select
                onChange={(e) => {
                  setLanguage(e.target.value);
                }}
                value={language}
                className="language-selector"
              >
                <option value="c">C</option>
                <option value="cpp">C++</option>
                <option value="csharp">C#</option>
                <option value="java">Java</option>
                <option value="python">Python</option>
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="php">PHP</option>
                <option value="ruby">Ruby</option>
                <option value="go">Go</option>
                <option value="rust">Rust</option>
                <option value="swift">Swift</option>
                <option value="kotlin">Kotlin</option>
                <option value="dart">Dart</option>
                <option value="r">R</option>
                <option value="matlab">MATLAB</option>
                <option value="perl">Perl</option>
                <option value="scala">Scala</option>
                <option value="lua">Lua</option>
                <option value="shell">Shell Scripting</option>
                <option value="html">HTML</option>
                <option value="css">CSS</option>
                <option value="sass">SASS</option>
                <option value="less">LESS</option>
                <option value="bootstrap">Bootstrap</option>
                <option value="tailwind">Tailwind CSS</option>
                <option value="materialui">Material UI</option>
                <option value="react">React</option>
                <option value="nextjs">Next.js</option>
                <option value="vue">Vue.js</option>
                <option value="nuxtjs">Nuxt.js</option>
                <option value="angular">Angular</option>
                <option value="jquery">jQuery</option>
                <option value="nodejs">Node.js</option>
                <option value="express">Express.js</option>
                <option value="nestjs">NestJS</option>
                <option value="springboot">Spring Boot</option>
                <option value="django">Django</option>
                <option value="flask">Flask</option>
                <option value="fastapi">FastAPI</option>
                <option value="laravel">Laravel</option>
                <option value="codeigniter">CodeIgniter</option>
                <option value="aspnet">ASP.NET</option>
                <option value="rails">Ruby on Rails</option>
                <option value="android">Android</option>
                <option value="ios">iOS</option>
                <option value="flutter">Flutter</option>
                <option value="reactnative">React Native</option>
                <option value="xamarin">Xamarin</option>
                <option value="ionic">Ionic</option>
                <option value="mysql">MySQL</option>
                <option value="postgresql">PostgreSQL</option>
                <option value="mongodb">MongoDB</option>
                <option value="sqlite">SQLite</option>
                <option value="oracle">Oracle Database</option>
                <option value="sqlserver">SQL Server</option>
                <option value="firebase">Firebase</option>
                <option value="redis">Redis</option>
                <option value="cassandra">Cassandra</option>
                <option value="dynamodb">DynamoDB</option>
                <option value="aws">AWS</option>
                <option value="azure">Microsoft Azure</option>
                <option value="gcp">Google Cloud Platform</option>
                <option value="digitalocean">DigitalOcean</option>
                <option value="heroku">Heroku</option>
                <option value="vercel">Vercel</option>
                <option value="netlify">Netlify</option>
                <option value="render">Render</option>
                <option value="git">Git</option>
                <option value="github">GitHub</option>
                <option value="gitlab">GitLab</option>
                <option value="bitbucket">Bitbucket</option>
                <option value="docker">Docker</option>
                <option value="kubernetes">Kubernetes</option>
                <option value="jenkins">Jenkins</option>
                <option value="ansible">Ansible</option>
                <option value="terraform">Terraform</option>
                <option value="nginx">Nginx</option>
                <option value="apache">Apache</option>
                <option value="ai">Artificial Intelligence</option>
                <option value="machinelearning">Machine Learning</option>
                <option value="deeplearning">Deep Learning</option>
                <option value="datascience">Data Science</option>
                <option value="tensorflow">TensorFlow</option>
                <option value="pytorch">PyTorch</option>
                <option value="opencv">OpenCV</option>
                <option value="scikitlearn">Scikit-learn</option>
                <option value="nlp">Natural Language Processing</option>
                <option value="generativeai">Generative AI</option>
                <option value="llm">Large Language Models (LLMs)</option>
                <option value="powerbi">Power BI</option>
                <option value="tableau">Tableau</option>
                <option value="excel">Microsoft Excel</option>
                <option value="pandas">Pandas</option>
                <option value="numpy">NumPy</option>
                <option value="matplotlib">Matplotlib</option>
                <option value="cybersecurity">Cyber Security</option>
                <option value="ethicalhacking">Ethical Hacking</option>
                <option value="networksecurity">Network Security</option>
                <option value="penetrationtesting">Penetration Testing</option>
                <option value="cryptography">Cryptography</option>
                <option value="blockchain">Blockchain</option>
                <option value="ethereum">Ethereum</option>
                <option value="solidity">Solidity</option>
                <option value="web3">Web3</option>
                <option value="smartcontracts">Smart Contracts</option>
                <option value="iot">Internet of Things (IoT)</option>
                <option value="arduino">Arduino</option>
                <option value="raspberrypi">Raspberry Pi</option>
                <option value="esp32">ESP32</option>
                <option value="embeddedsystems">Embedded Systems</option>
                <option value="windows">Windows</option>
                <option value="linux">Linux</option>
                <option value="ubuntu">Ubuntu</option>
                <option value="macos">macOS</option>
                <option value="testing">Software Testing</option>
                <option value="selenium">Selenium</option>
                <option value="cypress">Cypress</option>
                <option value="jest">Jest</option>
                <option value="mocha">Mocha</option>
                <option value="junit">JUnit</option>
                <option value="figma">Figma</option>
                <option value="adobexd">Adobe XD</option>
                <option value="photoshop">Adobe Photoshop</option>
                <option value="illustrator">Adobe Illustrator</option>
                <option value="canva">Canva</option>
                <option value="dsa">Data Structures & Algorithms</option>
                <option value="oops">Object-Oriented Programming</option>
                <option value="dbms">Database Management System</option>
                <option value="os">Operating Systems</option>
                <option value="cn">Computer Networks</option>
                <option value="coa"></option>
                <option value="compilerdesign">Compiler Design</option>
                <option value="softwareengineering"></option>
                <option value="api">REST API</option>
                <option value="graphql">GraphQL</option>
                <option value="microservices">Microservices</option>
                <option value="systemdesign">System Design</option>
                <option value="agile">Agile</option>
                <option value="scrum">Scrum</option>
                <option value="uiux">UI/UX Design</option>
                <option value="seo">SEO</option>
                <option value="wordpress">WordPress</option>
                <option value="shopify">Shopify</option>
                <option value="ecommerce">E-Commerce</option>
              </select>
            </div>

            <div>
              <button
                disabled={loading}
                onClick={get_response}
                className="blue-btn flex items-center gap-[10px]"
              >
                <i>
                  {loading ? (
                    <ClipLoader color="#fff" size={18} className="mt-2 " />
                  ) : (
                    <FaWandMagicSparkles />
                  )}
                </i>
                Analyze Code
              </button>
            </div>
          </div>
          <div className="code-editor">
            <Editor
              onChange={(code) => {
                setCode(code);
              }}
              value={code}
              width="100%"
              height="100%"
              language={language.toLocaleLowerCase()}
              beforeMount={handleEditorWillMount}
              theme="codeReviewTheme"
              Value={code}
            />
          </div>
          <div className="buttons px-[10px] flex items-center w-full gap-[10px]">
            <button
              className="trans flex items-center gap-[10px] w-full justify-center"
              onClick={fixCode}
            >
              {loading && screen === "fix" ? (
                <ClipLoader color="#fff" size={18} className="" aria-label="Loading Spinner" />
              ) : null} Fix Code
            </button>
            <button
              className="trans flex items-center gap-[10px] w-full justify-center "
              onClick={explain_Data}
            >
              {loading && screen === "explain" ? (
                <ClipLoader color="#fff" size={18} className="" aria-label="Loading Spinner" />
              ) : null}
              Explain Code
            </button>
          </div>
        </div>

        <div className="right w-[50%] h-full overflow-auto">
          {isNoContent ? (
            <div className=" w-full h-full flex items-center justify-center flex-col ">
              <i className="flex items-center justify-center p-[10px] w-[140px] h-[140px] rounded-[60%] bg-[var(--blue)] text-[45px]">
                <GoCodeReview />
              </i>
              <p className="text-white text-2xl mt-3 font-[700]">
                Analyze Code
              </p>
              <p>To see result!</p>
            </div>
          ) : (
            ""
          )}

          {screen === "analyze" ? (
            <div className="w-full overflow-auto h-full p-[20px] ">
              <div className="flex items-center gap-[15px]">
                <ScoreSquare score={data?.overallScore} />
                <div className="">
                  <h3 className="text-[30px] font-[600] m-0 p-0">
                    Overall Score
                  </h3>
                  <p className="-mt-1 text-gray-400">
                    Analysis complete based on 42 rules.
                  </p>
                </div>
              </div>

              <div className=" gridBox mt-7 items-center">
                {/* <ProgressBar name={"Test"} score={70} /> */}
                {data?.scoreBreakdown?.map((item, index) => {
                  return (
                    <ProgressBar
                      key={index}
                      name={item.name}
                      score={item.score}
                    />
                  );
                })}
              </div>

              <div className="summary mt-6 p-[15px] bg-[#17192C] rounded-lg">
                <div className="flex items-center justify-between">
                  <div className=" flex items-center gap-[10px] ">
                    <i className="text-[25px] text-[var(--blue)] ">
                      <LuFileText />
                    </i>
                    <h3 className="font[600] text-[20px] text-[var(--blue)] ">
                      Summary
                    </h3>
                  </div>
                  <i className="text-[30px] text-gray-500">
                    <BsStars />
                  </i>
                </div>
                <p className="text-gray-300 mt-2">{data?.summary}</p>
              </div>

              {data?.Critical ? (
                data.Critical.length > 0 ? (
                  <>
                    <div className="critical_Con mt-6">
                      <p className="text-[#FFB4AB] font-[700] mb-3">CRITICAL</p>

                      {/* <CriticalBox data={{title: "Error Handling", description: "Your code lacks proper error handling, which could lead to unexpected behavior and crashes. implement try...catch blocks to handle potential errors.", icon:"FaFileAlt"}}/> */}
                      {data?.Critical
                        ? data.Critical.length > 0
                          ? data.Critical.map((item, index) => (
                              <CriticalBox key={index} data={item} />
                            ))
                          : ""
                        : ""}
                    </div>
                  </>
                ) : (
                  ""
                )
              ) : (
                ""
              )}

              {data?.Warning ? (
                data.Warning.length > 0 ? (
                  <>
                    <div className="warning_con mt-6">
                      <p className="text-[#FFB783] font-[700] mb-2">WARNINGS</p>
                      {/* <WarningCom
                  data={{
                    title: "Unused Variables (1)",
                    line: "3",
                    icon: "FaCode",
                  }}
                /> */}
                      {data?.Warning
                        ? data.Warning.length > 0
                          ? data.Warning.map((item, index) => (
                              <WarningCom key={index} data={item} />
                            ))
                          : ""
                        : ""}
                    </div>
                  </>
                ) : (
                  ""
                )
              ) : (
                ""
              )}

              {data?.SecurityAudit &&
              data.SecurityAudit.metrics &&
              data.SecurityAudit.metrics.length > 0 ? (
                <div className="security_audit mt-6">
                  <p className="text-gray-400 font-[700] mb-3">SECURITY AUDIT</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[15px]">
                    {data.SecurityAudit.metrics.map((item, index) => (
                      <SecurityAudit
                        key={index}
                        data={{
                          name: item?.name || item?.title || item?.label,
                          Value: item?.value || item?.Value || item?.score || "",
                          description: item?.description || item?.detail || item?.details || "",
                        }}
                      />
                    ))}
                  </div>
                </div>
              ) : null}

              {data?.compliancestandards && data.compliancestandards.length > 0 ? (
                <div className="Compliance_Standards mt-6">
                  <p className="text-gray-400 font-[700] mb-5">COMPLIANCE & STANDARDS</p>
                  <div className="flex flex-col gap-[12px]">
                    {data.compliancestandards.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-[12px]">
                        <i className={item.check === "yes" ? "text-green-500 text-[20px]" : "text-red-500 text-[20px]"}>
                          {item.check === "yes" ? <FaRegCheckCircle /> : <FaRegTimesCircle />}
                        </i>
                        <p>{item.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="protip mt-6 mb-6 p-[15px] bg-[#101019] rounded-lg">
                <div className="flex items-center gap-[10px] mb-2">
                  <i className="text-[17px] text-[var(--blue)]">
                    <FaRegLightbulb />
                  </i>
                  <p className="font-[700] text-[16px]">PRO TIPS</p>
                </div>
                <p className="text-[14px] text-gray-400 mt -2">
                  Parameter binding prevents SQL injection by ensuring that user
                  input is never directly executed as code. This is the industry
                  standard for database security.
                </p>
              </div>
            </div>
          ) : screen === "explain" ? (
            <>
            <MarkdownPreview source={explainData}  />
            </>
          ) : (
            ""
          )}
        </div>
      </div>
    </>
  );
};

export default App;


